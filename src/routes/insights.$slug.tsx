import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getInsight } from "@/components/aumar-novo/insights-data";
import { InsightArticle } from "@/components/aumar-novo/InsightArticle";

export const Route = createFileRoute("/insights/$slug")({
  loader: ({ params }) => {
    const post = getInsight(params.slug);
    if (!post) throw notFound();
    return post;
  },
  head: ({ loaderData, params }) => {
    const title = loaderData
      ? `${loaderData.title} — Insights Aumar`
      : "Artigo não encontrado — Insights Aumar";
    const description = loaderData?.excerpt ?? "Artigo não disponível nos Insights da Aumar.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { name: "robots", content: "noindex, nofollow" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `https://aumar.com.br/insights/${params.slug}` },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: InsightArticlePage,
  notFoundComponent: InsightNotFound,
});

function InsightArticlePage() {
  const post = Route.useLoaderData();
  return <InsightArticle post={post} />;
}

function InsightNotFound() {
  return (
    <div className="aumar-novo min-h-screen">
      <main>
        <section className="novo-section">
          <div className="novo-wrap" style={{ textAlign: "center" }}>
            <p className="novo-eyebrow">Insights</p>
            <h1 className="novo-heading" style={{ marginInline: "auto" }}>
              Artigo não encontrado.
            </h1>
            <p className="novo-intro-copy" style={{ margin: "20px auto 0" }}>
              O conteúdo que você procura não está disponível. Explore os artigos publicados.
            </p>
            <div className="novo-article-actions" style={{ justifyContent: "center" }}>
              <Button asChild className="novo-button">
                <Link to="/insights">
                  <ArrowLeft aria-hidden /> Voltar aos Insights
                </Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
