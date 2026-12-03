import { AumarFloatingWhatsApp } from "@/components/aumar-novo/AumarFloatingWhatsApp";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { InsightsCards } from "@/components/aumar-novo/InsightsCards";
import "@/components/aumar-novo/novo.css";

const title = "Insights — Aumar Marketing Holístico";
const description =
  "Ideias, experiências e histórias que movimentam marcas: conteúdos sobre marca, experiência e presença digital a partir da trajetória da equipe Aumar.";

export const Route = createFileRoute("/insights/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aumar.com.br/insights" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: "https://aumar.com.br/logo-aumar-claro.png" },
      { property: "og:image:alt", content: "Aumar — Marketing Holístico" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://aumar.com.br/logo-aumar-claro.png" },
    ],
    links: [{ rel: "canonical", href: "https://aumar.com.br/insights" }],
  }),
  component: InsightsIndexPage,
});

function InsightsIndexPage() {
  return (
    <div className="aumar-novo min-h-screen">
      <header className="novo-article-nav">
        <div className="novo-wrap novo-article-nav-inner">
          <Link to="/" className="novo-brand" aria-label="Aumar — voltar à página principal">
            <img src="/logo-aumar-claro.png" alt="Aumar" />
            <span>MARKETING HOLÍSTICO</span>
          </Link>
          <Button asChild variant="outline" className="novo-button novo-button-outline">
            <Link to="/">
              <ArrowLeft aria-hidden /> Voltar à página
            </Link>
          </Button>
        </div>
        <svg className="novo-header-wave" aria-hidden="true" viewBox="0 0 1440 180" preserveAspectRatio="none">
          <path d="M0 0H1440V116C1300 148 1174 151 1038 126C884 98 752 104 612 137C450 175 278 164 0 124V0Z" fill="currentColor" />
        </svg>
      </header>
      <main>
        <section className="novo-section novo-insights-index">
          <div className="novo-wrap">
            <div className="novo-section-intro">
              <div>
                <p className="novo-eyebrow">Insights</p>
                <h1 className="novo-heading">Ideias, experiências e histórias que movimentam marcas.</h1>
              </div>
              <p className="novo-intro-copy">
                Conteúdos sobre marca, experiência e presença digital, a partir de projetos e
                aprendizados da nossa trajetória.
              </p>
            </div>
            <InsightsCards />
          </div>
        </section>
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
