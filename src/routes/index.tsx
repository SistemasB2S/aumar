import { createFileRoute } from "@tanstack/react-router";
import { NovoPage } from "@/components/aumar-novo/NovoPage";

const title = "Aumar — Marketing Holístico: marca, pessoas, experiência e digital";
const description =
  "A Aumar integra marca, pessoas, experiência e digital para fazer negócios crescerem por inteiro. Diagnóstico Prumo, estratégia e experiências que geram reputação e resultado.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aumar.com.br/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: NovoPage,
});
