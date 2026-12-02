import { AumarFloatingWhatsApp } from "./AumarFloatingWhatsApp";
import { useEffect, useRef, useState } from "react";
import { Menu, X, ArrowUpRight, MessageCircle, Star, Fingerprint, UsersRound, Route, MonitorSmartphone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import { clientLogos } from "@/lib/client-logos";
import { portfolio, googleReviews } from "./portfolio";
import { InsightsCards } from "./InsightsCards";
import ramalhosLogo from "./assets/ramalhos-brasil-logo.png.asset.json";
import texture from "@/assets/aumar-bg.jpg.asset.json";
import contactVideo from "@/assets/contact-video.mp4.asset.json";
import seaVideo from "@/assets/sea-video.mp4.asset.json";
import { HeroVideos } from "./HeroVideos";
import "./novo.css";

const WA = `https://wa.me/5519986059558?text=${encodeURIComponent(
  "Olá, Aumar! Vim pelo site e gostaria de conversar sobre um projeto.",
)}`;
const B2S = "https://b2smarketing.com.br/";

// Official original logo: https://ramalhos.com.br/wp-content/uploads/2025/02/logotipo-Ramalhos_Brasil.png
// Keep this replacement local: the homepage retains its original shared list.
export const novoClientLogos = clientLogos.map(logo =>
  logo.name === "Grupo Pura"
    ? { name: "Ramalhos Brasil", url: ramalhosLogo.url }
    : logo,
);

const nav = [
  ["solucoes", "Soluções"],
  ["portfolio", "Portfólio"],
  ["insights", "Insights"],
  ["clientes", "Clientes"],
  ["depoimentos", "Depoimentos"],
  ["contato", "Contato"],
] as const;

const WA_EXP = `https://wa.me/5519986059558?text=${encodeURIComponent(
  "Olá, Aumar! Vim pelo site e quero conversar sobre a experiência do meu cliente.",
)}`;

export const pilares = [
  { t: "Brand | Marca e posicionamento", d: "Definimos como sua empresa quer ser reconhecida e como apresenta seus diferenciais, com uma comunicação clara em cada ponto de contato.", itens: ["Diagnóstico e posicionamento de marca.", "Identidade visual e linguagem da marca.", "Planejamento de marketing e comunicação.", "Campanhas e materiais institucionais e comerciais."] },
  { t: "People | Pessoas e atendimento", d: "Preparamos quem representa sua empresa para atender, vender e se relacionar de forma coerente com a marca e com as necessidades do cliente.", itens: ["Treinamento de equipes de atendimento e vendas.", "Estruturação de processos e padrões de atendimento.", "Comunicação interna e alinhamento das equipes.", "Mentorias para lideranças e times comerciais."] },
  { t: "Experience | Jornada e relacionamento", d: "Analisamos o caminho do cliente para identificar dificuldades e melhorar os momentos de atendimento, compra, entrega e pós-venda.", itens: ["Mapeamento e melhoria da jornada do cliente.", "Avaliação dos pontos de contato com a empresa.", "Ações de pós-venda, fidelização e reativação.", "Eventos, feiras e ativações de marca.", "Pesquisas de satisfação e escuta do cliente."] },
  { t: "Digital | Presença e conexão", d: "Criamos e gerenciamos os canais digitais que ajudam o cliente a conhecer sua empresa, encontrar o que precisa, comprar e continuar em contato.", itens: ["Gestão de redes sociais e produção de conteúdo.", "Tráfego pago e captação de leads.", "Sites, landing pages e lojas virtuais.", "CRM e automações de relacionamento."] },
];

const pilarIcons: Record<string, typeof Fingerprint> = {
  "Brand | Marca e posicionamento": Fingerprint,
  "People | Pessoas e atendimento": UsersRound,
  "Experience | Jornada e relacionamento": Route,
  "Digital | Presença e conexão": MonitorSmartphone,
};


// Falas literais dos depoimentos originais publicados em b2smarketing.com.br.
const depoimentos: { n: string; c: string; m: string; s: string }[] = [
  { n: "José Francisco Gasparini", c: "Proprietário", m: "Bom Pano", s: "A B2S surpreendeu a gente, gerando um resultado muito rápido." },
  { n: "Fernando Malhação", c: "Diretor", m: "Dojo Fight", s: "Estamos há 10 anos juntos com a B2S. Construímos uma grande história de sucesso nessa jornada. Houve uma conexão muito boa." },
  { n: "Francisco Bonfati", c: "Cliente", m: "São Camilo Purificadores", s: "Competência em Marketing e pessoas simpáticas é com a B2S." },
  { n: "Thiago Orico", c: "Cliente", m: "Oricos Tecnologia", s: "Marketing digital e rankeamento do seu site no google é com os especialistas B2S. Pessoal comprometido, criativo e cheio de vontade de contribuir da melhor forma." },
  { n: "Lucas Brancati", c: "Diretor", m: "InvestMasters Negócios Imobiliários", s: "Contratamos a B2S para ampliar a nossa participação nas midias sociais. A B2S fez um novo site para nós totalmente acessivel, responsivo, bem visual e muito bonito." },
];

// Defina true para reativar a seção de pessoas e diferenciais quando o cliente solicitar.
const SHOW_TEAM_SECTION = false;

const equipe = [
  ["Dani Valente", "CHO Holística e Diretora Criativa"],
  ["Bruno Valente", "Conselheiro mentor de empresa"],
  ["Luiz Henrique", "Mentor de Posicionamento"],
  ["Pri Penteado", "Gestora de projetos"],
  ["Carol Reis", "Executiva de contas"],
  ["Gui Braga", "Designer"],
  ["Wiliam Jamal", "Social Media e Tráfego Pago"],
  ["Rodrigo", "Videomaker"],
  ["Milena", "Marketplace Manager"],
  ["Renê", "Especialista em IA"],
];

function RealImage({ src, alt, eager = false }: { src: string; alt: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="novo-image-fallback">{alt} · Consulte o projeto na fonte original</div>;
  return <img src={src} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" width={808} height={632} onError={() => setFailed(true)} />;
}

function WaButton({ label = "Falar no WhatsApp", light = false }: { label?: string; light?: boolean }) {
  return <Button asChild className={`novo-button ${light ? "novo-button-light" : ""}`}>
    <a href={WA} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden />{label}</a>
  </Button>;
}

function WaveDivider({ tone = "paper", top = false }: { tone?: "paper" | "wine" | "ink"; top?: boolean }) {
  return <div className={`novo-wave novo-wave-${tone}${top ? " novo-wave-top" : ""}`} aria-hidden="true"><svg viewBox="0 0 1440 100" preserveAspectRatio="none"><path d="M0,40 C240,90 480,0 720,30 C960,60 1200,100 1440,50 L1440,100 L0,100 Z" fill="currentColor" /></svg></div>;
}

function WaveLine() {
  return <div className="novo-wave-line" aria-hidden="true"><svg viewBox="0 0 1200 24" preserveAspectRatio="none"><path d="M0,12 C150,22 350,2 500,12 C650,22 900,2 1050,12 C1125,17 1170,14 1200,12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg></div>;
}

export function NovoPage() {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); toggleRef.current?.focus(); }
      if (event.key !== "Tab") return;
      const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
      const first = links[0];
      const last = links[links.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); toggleRef.current?.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggleRef.current?.focus(); }
      else if (document.activeElement === toggleRef.current) { event.preventDefault(); (event.shiftKey ? last : first)?.focus(); }
    };
    document.addEventListener("keydown", keydown);
    return () => { document.body.style.overflow = previous; document.removeEventListener("keydown", keydown); };
  }, [open]);
  return (
    <div className="aumar-novo min-h-screen">
      <header className="novo-header">
        <div className="novo-wrap novo-header-inner">
          <a href="#topo" className="novo-brand" aria-label="Aumar — início"><img src="/logo-aumar-claro.png" alt="Aumar" /><span>MARKETING HOLÍSTICO</span></a>
          <nav aria-label="Principal" className="novo-nav">
            {nav.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
            <WaButton label="WhatsApp" light />
          </nav>
          <Button ref={toggleRef} variant="ghost" size="icon" className="novo-menu-toggle" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="novo-mobile-menu" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </Button>
        </div>
        {open && <nav ref={menuRef} id="novo-mobile-menu" aria-label="Menu móvel" className="novo-mobile-nav">
          {nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
          <div className="mt-5"><WaButton light /></div>
        </nav>}
        <svg className="novo-header-wave" aria-hidden="true" viewBox="0 0 1440 180" preserveAspectRatio="none"><path d="M0 0H1440V116C1300 148 1174 151 1038 126C884 98 752 104 612 137C450 175 278 164 0 124V0Z" fill="currentColor" /></svg>
      </header>
      <main id="topo">
        <section className="novo-hero">
          <HeroVideos />
          <div className="novo-hero-texture" aria-hidden="true" style={{ backgroundImage: `url(${texture.url})`, backgroundRepeat: "repeat", backgroundSize: "600px auto" }} />
          <div className="novo-wrap novo-hero-content">
            <h1>A gente se aprofunda no seu negócio para construir o caminho com você.</h1>
            <div className="novo-hero-actions">
              <Button asChild className="novo-button novo-button-light novo-button-hero">
                <a href={WA} target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                  Vamos conversar
                </a>
              </Button>
            </div>
          </div>
          <a href="#portfolio" className="novo-hero-scroll" aria-label="Descer para o conteúdo"><ChevronDown aria-hidden /></a>
          <WaveDivider />
        </section>

        <section id="portfolio" className="novo-section">
          <div className="novo-wrap">
            <div className="novo-section-intro">
              <div><p className="novo-eyebrow">Portfólio Aumar</p><h2 className="novo-heading">Marcas com expressão própria.</h2></div>
              <p className="novo-intro-copy">Projetos, identidades e campanhas que traduzem ideias em marcas com personalidade. Explore os trabalhos e conheça seus detalhes.</p>
            </div>
            <div className="novo-project-grid">
              {portfolio.map(p => <article key={p.name} className="novo-project">
                <a href={p.url} target="_blank" rel="noopener noreferrer" aria-label={`Ver projeto ${p.name} — ${p.category}, acervo da trajetória da equipe — no Behance (nova guia)`}><div className="novo-project-image"><RealImage src={p.image} alt={`Capa original do projeto ${p.name}, acervo de projetos da trajetória da equipe`} /></div></a>
              </article>)}
            </div>
          </div>
        </section>

        <WaveLine />
        <section id="clientes" className="novo-clients novo-section">
          <div className="novo-wrap">
            <p className="novo-eyebrow text-center">Marcas que fizeram parte da nossa trajetória</p>
            <ul className="novo-logo-grid">{novoClientLogos.map(l => <li key={l.name}><img src={l.url} alt={l.name} loading="lazy" decoding="async" /></li>)}</ul>
          </div>
        </section>

        <WaveLine />

        <section id="solucoes" className="novo-section novo-services" aria-labelledby="novo-fazemos-title">
          <div className="novo-wrap">
            <h2 id="novo-fazemos-title" className="novo-eyebrow">O que fazemos</h2>
            <p className="novo-heading novo-services-lead">Melhoramos a experiência do seu cliente, da primeira impressão ao próximo negócio.</p>
            <p className="novo-body novo-services-intro">Integramos marca, pessoas, experiências e canais digitais para conectar o que sua empresa comunica ao que o cliente encontra na prática.</p>
            <div className="novo-service-grid">{pilares.map(p => {
              const Icon = pilarIcons[p.t];
              return <article key={p.t} className="novo-service">
              {Icon && <Icon size={36} strokeWidth={1.5} className="novo-service-icon" aria-hidden />}
              <h3>{p.t}</h3><p>{p.d}</p>
              <p className="novo-service-sub">O que fazemos:</p>
              <ul>{p.itens.map(i => <li key={i}>{i}</li>)}</ul>
            </article>; })}</div>
            <div className="novo-services-close">
              <span className="novo-close-rule" aria-hidden />
              <p>Quatro dimensões conectadas em toda a jornada: atrair, entender, converter e relacionar.</p>
              <Button asChild className="novo-button novo-button-light"><a href={WA_EXP} target="_blank" rel="noopener noreferrer">Vamos conversar sobre a experiência do seu cliente <ArrowUpRight aria-hidden /></a></Button>
            </div>
          </div>
        </section>

        <section id="insights" className="novo-section novo-insights">
          <div className="novo-wrap">
            <div className="novo-section-intro">
              <div><p className="novo-eyebrow">Insights</p><h2 className="novo-heading">Ideias, experiências e histórias que movimentam marcas.</h2></div>
              <p className="novo-intro-copy">Conteúdos sobre marca, experiência e presença digital, a partir de projetos e aprendizados da nossa trajetória.</p>
            </div>
            <InsightsCards />
            <div className="novo-insights-more">
              <Link to="/insights" className="novo-project-link">Ver todos os Insights <ArrowUpRight size={15} aria-hidden /></Link>
            </div>
          </div>
        </section>

        <section id="google-reviews" className="novo-reviews" aria-labelledby="novo-google-title">
          <video className="novo-reviews-video" src={seaVideo.url} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
          <div className="novo-reviews-veil" aria-hidden="true" />
          <WaveDivider top />
          <WaveDivider />
          <div className="novo-wrap novo-review-layout">
            <div><p className="novo-eyebrow">Avaliações no Google</p><h2 id="novo-google-title" className="novo-heading">Confiança que vem de quem viveu a experiência.</h2><p className="mt-5 text-sm leading-relaxed">Perfil público: {googleReviews.name}<br />Americana · SP</p></div>
            <div>
              <div className="novo-review-score">{googleReviews.rating.toLocaleString("pt-BR")}<span>/5</span></div>
              <div className="novo-stars" aria-label="Representação iconográfica de cinco estrelas">{Array.from({ length: 5 }, (_, i) => <Star key={i} aria-hidden />)}</div>
              <p className="novo-review-detail">{googleReviews.total} avaliações no Google<br />Consulta em {googleReviews.checkedOn}</p>
              <Button asChild className="novo-button novo-button-light"><a href={googleReviews.url} target="_blank" rel="noopener noreferrer">Ler avaliações no Google <ArrowUpRight aria-hidden /></a></Button>
            </div>
          </div>
        </section>

        <section id="depoimentos" className="novo-section novo-testimonials">
          <div className="novo-wrap">
            <p className="novo-eyebrow">Aumar B2S · Depoimentos da trajetória</p><h2 className="novo-heading">O que disseram sobre o trabalho da equipe.</h2>
            <p className="novo-intro-copy mt-5">Relatos de clientes sobre projetos e atendimentos da trajetória da equipe. Falas originais dos clientes, publicadas na fonte. Esta seleção é distinta das avaliações do Google.</p>
            <div className="novo-quote-grid">{depoimentos.map(d => <article key={d.n} className="novo-quote">
              <p className="novo-quote-text">“{d.s}”</p>
              <p className="novo-quote-name">{d.n}</p><p className="novo-quote-meta">{d.c} · {d.m}</p>
              <div className="novo-quote-source"><p>Relato histórico · fonte original</p><a href={B2S} target="_blank" rel="noopener noreferrer" className="underline">Ver fonte original</a></div>
            </article>)}</div>
          </div>
        </section>

        {SHOW_TEAM_SECTION && (
        <section className="novo-section">
          <div className="novo-wrap">
            <p className="novo-eyebrow">Diferenciais e equipe</p><h2 className="novo-heading">Gente sênior, perto do seu projeto.</h2>
            <ul className="novo-body mt-8 grid gap-5 sm:grid-cols-3"><li>Visão integrada: marca, pessoas, experiência e digital no mesmo plano.</li><li>Diagnóstico próprio (Prumo) antes de qualquer execução.</li><li>Equipe multidisciplinar com repertório em indústria, varejo e serviços.</li></ul>
            <ul className="novo-team-grid">{equipe.map(([n, f]) => <li key={n}><p>{n}</p><p>{f}</p></li>)}</ul>
          </div>
        </section>
        )}

        <section id="contato" className="novo-section novo-contact">
          <video className="novo-contact-video" src={contactVideo.url} autoPlay muted loop playsInline preload="auto" aria-hidden="true" tabIndex={-1} />
          <div className="novo-contact-veil" aria-hidden="true" />
          <WaveDivider top />
          <WaveDivider tone="ink" />
          <div className="novo-wrap"><p className="text-xs uppercase mb-5">O primeiro passo pode ser seu.</p><h2 className="novo-heading">Vamos fazer o Mergulho de Marca?</h2><p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed">Conte o momento do seu negócio. Respondemos pelo WhatsApp oficial da Aumar.</p><div className="mt-9 flex justify-center"><WaButton label="+55 (19) 98605-9558" light /></div></div>
        </section>
      </main>
      <AumarFloatingWhatsApp />
    </div>
  );
}
