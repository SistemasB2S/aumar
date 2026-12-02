import helukabelLogo from "@/assets/clientes/cliente-20.png.asset.json";
import primiciaPhoto from "./assets/use-primicia.webp.asset.json";

export type InsightBlock = { type: "h2" | "h3" | "p"; text: string };

export type InsightCover =
  | { kind: "photo"; src: string; alt: string; credit: string }
  | { kind: "logo"; src: string; alt: string }
  | { kind: "type"; text: string };

export interface Insight {
  slug: string;
  title: string;
  category: string;
  sublabel?: string;
  excerpt: string;
  cover: InsightCover;
  lead: string;
  blocks: InsightBlock[];
  source: { label: string; url: string };
}

export const insights: Insight[] = [
  {
    slug: "helukabel-expomafe",
    title: "Experiências de marca na indústria: Helukabel na EXPOMAFE",
    category: "Experiência",
    excerpt:
      "Presença em feira de negócios é experiência de marca ao vivo. Revisitamos a participação da Helukabel do Brasil na EXPOMAFE e o que um estande bem pensado comunica.",
    cover: {
      kind: "logo",
      src: helukabelLogo.url,
      alt: "Logotipo da Helukabel em composição gráfica editorial da Aumar",
    },
    lead:
      "Presença em feira de negócios é experiência de marca ao vivo. Revisitamos a participação da Helukabel do Brasil na EXPOMAFE para entender o que um estande bem pensado comunica.",
    blocks: [
      { type: "h2", text: "O contexto" },
      {
        type: "p",
        text: "A EXPOMAFE é uma feira dedicada a máquinas-ferramenta e automação industrial, reunindo empresas de diversos setores. Para a Helukabel do Brasil, indústria de cabos e sistemas, estar presente significava encontrar clientes e parceiros em um ambiente técnico e competitivo.",
      },
      { type: "h2", text: "A parceria" },
      {
        type: "p",
        text: "A ação foi construída em conjunto: a Weeare organizou o estande e a B2S Marketing participou da comunicação e da parceria do projeto, acompanhando a presença da marca na feira.",
      },
      { type: "h2", text: "O que aprendemos" },
      {
        type: "p",
        text: "Em feiras, a marca é testada em tempo real: cada detalhe do espaço, do atendimento e dos materiais vira ponto de contato. Experiência de marca não acontece só no digital — ela se constrói onde o cliente está.",
      },
    ],
    source: {
      label: "Ver fonte original",
      url: "https://b2smarketing.com.br/weeare-e-b2s-marketing-marcam-presenca-na-feira-expomafe-com-a-helukabel-do-brasil/",
    },
  },
  {
    slug: "use-primicia",
    title: "Reposicionamento e identidade: a transformação da USE Primícia",
    category: "Branding",
    excerpt:
      "Reposicionar uma marca é mais do que trocar um logotipo. A transformação da USE Primícia mostra como identidade visual e comunicação caminham juntas.",
    cover: {
      kind: "photo",
      src: primiciaPhoto.url,
      alt: "Fábrica da USE Primícia vista de fora, fotografia publicada pela B2S Marketing",
      credit: "Fotografia publicada na fonte original",
    },
    lead:
      "Reposicionar uma marca é mais do que trocar um logotipo. A transformação da USE Primícia mostra como identidade e comunicação caminham juntas.",
    blocks: [
      { type: "h2", text: "O desafio" },
      {
        type: "p",
        text: "A USE Primícia, marca de moda, precisava renovar sua expressão no mercado: uma nova identidade e uma comunicação coerentes com o posicionamento que queria ocupar.",
      },
      { type: "h2", text: "A transformação" },
      {
        type: "p",
        text: "A Brand2Scale participou da criação da identidade visual e a B2S Marketing conduziu a estratégia e as campanhas de marketing, dando nova cara e nova voz à marca.",
      },
      { type: "h2", text: "O que aprendemos" },
      {
        type: "p",
        text: "Identidade visual sem estratégia é enfeite; estratégia sem identidade é invisível. O reposicionamento funciona quando forma e discurso nascem do mesmo lugar.",
      },
    ],
    source: {
      label: "Ver fonte original",
      url: "https://b2smarketing.com.br/b2s-transforma-a-marca-use-primicia-e-revoluciona-seu-posicionamento-no-mercado/",
    },
  },
  {
    slug: "investmasters",
    title: "Presença digital que acompanha o negócio: InvestMasters",
    category: "Digital",
    sublabel: "Relato de projeto",
    excerpt:
      "Um relato de projeto sobre presença digital: site responsivo e mídias sociais acompanhando o ritmo de um negócio imobiliário.",
    cover: { kind: "type", text: "InvestMasters" },
    lead:
      "Um relato de projeto sobre presença digital: site responsivo e mídias sociais acompanhando o ritmo de um negócio imobiliário.",
    blocks: [
      { type: "h2", text: "O relato" },
      {
        type: "p",
        text: "Em depoimento publicado no site da B2S Marketing, Lucas Brancati, diretor da InvestMasters Negócios Imobiliários, relata o desenvolvimento de um novo site responsivo e o trabalho de presença nas mídias sociais.",
      },
      { type: "h2", text: "O que aprendemos" },
      {
        type: "p",
        text: "Presença digital não é um projeto com fim: é um acompanhamento contínuo, que evolui junto com o negócio e com o comportamento do cliente.",
      },
    ],
    source: { label: "Ver fonte original", url: "https://b2smarketing.com.br/" },
  },
];

export const getInsight = (slug: string) => insights.find(i => i.slug === slug);
