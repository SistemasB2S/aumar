import mbFilmes from "./assets/behance-41184551.webp.asset.json";
import viePrivilege from "./assets/behance-41180095.webp.asset.json";
import vilaForro from "./assets/behance-33144837.webp.asset.json";
import saoJoao from "./assets/behance-33138741.webp.asset.json";
import anunciosRamalhos from "./assets/behance-33072593.webp.asset.json";
import papelariaRamalhos from "./assets/behance-33067805.webp.asset.json";
import ctn from "./assets/behance-33133999.webp.asset.json";
import sega from "./assets/behance-36069327.webp.asset.json";
import novaDojo from "./assets/behance-44588689.webp.asset.json";

export const portfolio = [
  { name: "Identidade MB Filmes", category: "Identidade visual", image: mbFilmes.url, url: "https://www.behance.net/gallery/41184551/Identidade-MB-Filmes" },
  { name: "Anúncio Revista Vie Privilege", category: "Anúncio editorial", image: viePrivilege.url, url: "https://www.behance.net/gallery/41180095/Anuncio-Revista-Vie-Privilege" },
  { name: "Vila do Forró — CTN", category: "Campanha e eventos", image: vilaForro.url, url: "https://www.behance.net/gallery/33144837/Vila-do-Forro-CTN" },
  { name: "São João de Nóis Tudim — CTN", category: "Campanha e eventos", image: saoJoao.url, url: "https://www.behance.net/gallery/33138741/Sao-Joao-de-Nois-Tudim-CTN" },
  { name: "Anúncios Ramalhos Brasil", category: "Publicidade", image: anunciosRamalhos.url, url: "https://www.behance.net/gallery/33072593/Anuncios-Ramalhos-Brasil" },
  { name: "Papelaria Ramalhos Brasil", category: "Identidade e materiais", image: papelariaRamalhos.url, url: "https://www.behance.net/gallery/33067805/Papelaria-Ramalhos-Brasil" },
  { name: "Identidade CTN — Centro de Tradições Nordestinas", category: "Identidade visual", image: ctn.url, url: "https://www.behance.net/gallery/33133999/Identidade-CTN-Centro-de-Tradicoes-Nordestinas" },
  { name: "Anúncios Revista Sega Construtora", category: "Anúncio editorial", image: sega.url, url: "https://www.behance.net/gallery/36069327/Anuncios-Revista-Sega-Construtora" },
  { name: "Nova Dojo Fight", category: "Branding", image: novaDojo.url, url: "https://www.behance.net/gallery/44588689/Nova-Dojo-Fight" },
] as const;

export const googleReviews = {
  rating: 4.9,
  total: 48,
  checkedOn: "23/10/2026",
  name: "B2S Marketing & Aumar",
  url: "https://www.google.com/maps/search/?api=1&query=B2S%20Marketing%20%26%20Aumar&query_place_id=ChIJhW_GJ8WbyJQRewbQwRAQVWU",
} as const;