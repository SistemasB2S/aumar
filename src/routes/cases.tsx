import { createFileRoute } from "@tanstack/react-router";
import html from "@/components/cases/cases-page.html?raw";

function withTags(page: string) {
  const ga = (process.env.GOOGLE_ANALYTICS_MEASUREMENT_ID ?? "").trim();
  const gaId = ga.match(/G-[A-Z0-9]{4,}/i)?.[0];
  const ids = ["AW-963493286", ...(gaId ? [gaId] : [])];
  const tag =
    `<script async src="https://www.googletagmanager.com/gtag/js?id=${ids[0]}"></script>` +
    `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());` +
    ids.map((id) => `gtag('config','${id}');`).join("") +
    `</script>`;
  const pixel =
    `<script>!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','1461777282547877',{});fbq('track','PageView');</script>` +
    `<noscript><img height="1" width="1" style="display:none" src="https://www.facebook.com/tr?id=1461777282547877&ev=PageView&noscript=1" alt=""/></noscript>`;
  return page.replace("</head>", tag + pixel + "</head>");
}

export const Route = createFileRoute("/cases")({
  head: () => ({
    meta: [
      { title: "Cases Aumar — Marketing Holístico na prática" },
      { name: "description", content: "Conheça cases da Aumar: marca, identidade, experiência e presença digital construídas com profundidade." },
      { name: "robots", content: "index, follow" },
      { property: "og:title", content: "Cases Aumar — Marketing Holístico na prática" },
      { property: "og:description", content: "Cases da Aumar: marca, identidade e experiência construídas com profundidade." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aumar.com.br/cases" },
      { property: "og:image", content: "https://aumar.com.br/cases/aumar-logo.png" },
      { property: "og:image:alt", content: "Aumar — Cases" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://aumar.com.br/cases/aumar-logo.png" },
    ],
    links: [{ rel: "canonical", href: "https://aumar.com.br/cases" }],
  }),
  server: {
    handlers: {
      GET: () =>
        new Response(withTags(html), {
          headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "public, max-age=300" },
        }),
    },
  },
});
