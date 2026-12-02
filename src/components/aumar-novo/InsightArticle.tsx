import { AumarFloatingWhatsApp } from "./AumarFloatingWhatsApp";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Insight } from "./insights-data";
import { InsightCoverArt } from "./InsightsCards";
import "./novo.css";

const WA = `https://wa.me/5519986059558?text=${encodeURIComponent(
  "Olá, Aumar! Li um artigo nos Insights e gostaria de conversar sobre um projeto.",
)}`;

export function InsightArticle({ post }: { post: Insight }) {
  return (
    <div className="aumar-novo min-h-screen">
      <header className="novo-article-nav">
        <div className="novo-wrap novo-article-nav-inner">
          <Link to="/" className="novo-brand" aria-label="Aumar — voltar à página principal">
            <img src="/logo-aumar-claro.png" alt="Aumar" />
            <span>MARKETING HOLÍSTICO</span>
          </Link>
          <Button asChild className="novo-button novo-button-light">
            <a href={WA} target="_blank" rel="noopener noreferrer">
              <MessageCircle aria-hidden /> WhatsApp
            </a>
          </Button>
        </div>
        <svg className="novo-header-wave" aria-hidden="true" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path d="M0 0H1440V116C1300 148 1174 151 1038 126C884 98 752 104 612 137C450 175 278 164 0 124V0Z" fill="currentColor" />
        </svg>
      </header>
      <main>
        <article className="novo-article">
          <div className="novo-wrap novo-article-wrap">
            <nav aria-label="Trilha de navegação" className="novo-breadcrumb">
              <Link to="/">Início</Link>
              <span aria-hidden>/</span>
              <Link to="/insights">Insights</Link>
              <span aria-hidden>/</span>
              <span aria-current="page">{post.title}</span>
            </nav>
            <p className="novo-post-category">
              {post.category}
              {post.sublabel ? ` · ${post.sublabel}` : ""}
            </p>
            <h1 className="novo-article-title">{post.title}</h1>
            <p className="novo-article-lead">{post.lead}</p>
            <figure className="novo-article-cover">
              <InsightCoverArt cover={post.cover} />
              {post.cover.kind === "photo" && (
                <figcaption className="novo-project-meta">{post.cover.credit}</figcaption>
              )}
            </figure>
            <div className="novo-article-body">
              {post.blocks.map((b, i) =>
                b.type === "h2" ? (
                  <h2 key={i}>{b.text}</h2>
                ) : b.type === "h3" ? (
                  <h3 key={i}>{b.text}</h3>
                ) : (
                  <p key={i}>{b.text}</p>
                ),
              )}
            </div>
            <div className="novo-article-source">
              <p>
                As informações deste artigo provêm de histórico documentado no site da B2S Marketing,
                que faz parte da trajetória da equipe Aumar.
              </p>
              <a href={post.source.url} target="_blank" rel="noopener noreferrer" className="novo-project-link">
                {post.source.label} <ArrowUpRight size={15} aria-hidden />
              </a>
            </div>
            <div className="novo-article-actions">
              <Button asChild variant="outline" className="novo-button novo-button-outline">
                <Link to="/insights">
                  <ArrowLeft aria-hidden /> Voltar aos Insights
                </Link>
              </Button>
              <Button asChild className="novo-button">
                <a href={WA} target="_blank" rel="noopener noreferrer">
                  <MessageCircle aria-hidden /> Conversar com a Aumar
                </a>
              </Button>
            </div>
          </div>
        </article>
      </main>
      <footer className="novo-footer">
        <div className="novo-wrap">
          <p className="novo-copyright">© {new Date().getFullYear()} Aumar. Todos os direitos reservados.</p>
        </div>
      </footer>
      <AumarFloatingWhatsApp />
    </div>
  );
}
