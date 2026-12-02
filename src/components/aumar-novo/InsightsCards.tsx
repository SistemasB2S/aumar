import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { insights, type InsightCover } from "./insights-data";
import "./novo.css";

export function InsightCoverArt({ cover }: { cover: InsightCover }) {
  if (cover.kind === "photo") {
    return <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />;
  }
  if (cover.kind === "logo") {
    return (
      <div className="novo-post-cover-art" aria-hidden={false}>
        <span className="novo-post-cover-ring" aria-hidden />
        <span className="novo-post-cover-ring novo-post-cover-ring-2" aria-hidden />
        <img src={cover.src} alt={cover.alt} loading="lazy" decoding="async" />
      </div>
    );
  }
  return (
    <div className="novo-post-cover-art novo-post-cover-type">
      <span className="novo-post-cover-ring" aria-hidden />
      <span className="novo-post-cover-ring novo-post-cover-ring-2" aria-hidden />
      <span className="novo-post-cover-word">{cover.text}</span>
    </div>
  );
}

export function InsightsCards() {
  return (
    <div className="novo-post-grid">
      {insights.map(post => (
        <article key={post.slug} className="novo-post">
          <Link
            to="/insights/$slug"
            params={{ slug: post.slug }}
            className="novo-post-link"
            aria-label={`Ler artigo: ${post.title}`}
          >
            <div className="novo-post-cover">
              <InsightCoverArt cover={post.cover} />
            </div>
            <div className="novo-post-body">
              <p className="novo-post-category">
                {post.category}
                {post.sublabel ? ` · ${post.sublabel}` : ""}
              </p>
              <h3>{post.title}</h3>
              <p className="novo-post-excerpt">{post.excerpt}</p>
              <span className="novo-post-cta">
                Ler artigo <ArrowUpRight size={14} aria-hidden />
              </span>
            </div>
          </Link>
        </article>
      ))}
    </div>
  );
}
