import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import esportivoCss from "../styles/esportivo.css?url";

const A = "/site-assets/";
const SITE = "https://refrigerantesesportivo.com.br";
const IG = "https://www.instagram.com/refrigerantesesportivo/";
const SPOTIFY = "https://open.spotify.com/playlist/705lpa9jveuc9sw1O42gp9";
const FB = "https://www.facebook.com/people/Refrigerante-Esportivo/61576809853523/";

type Flavor = { id: string; name: string; tag: string; text: string; img: string; c1: string; c2: string; ink: string };

export const FLAVORS: Flavor[] = [
  { id: "guarana", name: "Guaraná", tag: "O clássico da mesa", text: "Dourado, borbulhante e do jeito que a família conhece.", img: "8d083a6a5c96eab3.webp", c1: "#0b3d91", c2: "#2a9df4", ink: "#ffd400" },
  { id: "laranja", name: "Laranja", tag: "Cor de fim de tarde", text: "Laranja vibrante para dividir no almoço de domingo.", img: "b149adb42f843d99.webp", c1: "#7a1f00", c2: "#ff6a13", ink: "#fff1c2" },
  { id: "uva", name: "Uva", tag: "Intenso por natureza", text: "Roxo profundo, borbulhas finas e sabor marcante.", img: "d8dc94c726d1a087.webp", c1: "#2a0b4a", c2: "#b04ad8", ink: "#f6d2ff" },
  { id: "abacaxi", name: "Abacaxi", tag: "Tropical sem pedir licença", text: "Um sabor ensolarado para o calor de qualquer dia.", img: "d3a58aa827225714.webp", c1: "#6b4a00", c2: "#ffcc00", ink: "#1b1300" },
  { id: "gengibirra", name: "Gengibirra", tag: "Tradição que arde no peito", text: "Um sabor de raiz, com personalidade de sobra.", img: "fbf768835aed5aa3.webp", c1: "#4a0020", c2: "#e0245e", ink: "#ffe1ec" },
  { id: "datubeba", name: "Datubeba", tag: "Só quem conhece, sabe", text: "Um nome que é memória afetiva em cada garrafa.", img: "18feab6d161330dc.webp", c1: "#5a2a00", c2: "#f59a1b", ink: "#fff3d6" },
  { id: "maca", name: "Maçã", tag: "Leve e brilhante", text: "Vermelho de festa, refrescância de todo dia.", img: "260728e8956987e1.webp", c1: "#4d0505", c2: "#d4232b", ink: "#ffe0d0" },
];

const SHOWCASE = [
  ["Tri-Cola", "18d4bd7215174872.webp"], ["Guaraná sem açúcar", "24d893e90810390b.webp"], ["Limão", "c15114c78204b5a7.webp"],
  ["Groselha", "ca623a2491348f66.webp"], ["Gengibirra (vidro)", "46a34749b195d0c6.webp"], ["Laranja (vidro)", "c83bc1de27be93ea.webp"],
  ["Maçã (vidro)", "028d865f5370ee97.webp"], ["Abacaxi (vidro)", "76542e1398e88d40.webp"], ["Soda Limonada", "e31e76c27ec2d917.webp"],
  ["Datubeba (vidro)", "cd4dd55f633ab061.webp"], ["Água Mineral", "00aac64d46298174.webp"],
] as const;

export const Route = createFileRoute("/esportivo")({
  head: () => ({
    meta: [
      { title: "Esportivo — Seu ritmo. Seu sabor. (Conceito)" },
      { name: "description", content: "Conceito de nova experiência para o Refrigerante Esportivo: escolha seu sabor e mergulhe na tradição." },
      { property: "og:title", content: "Esportivo — Seu ritmo. Seu sabor." },
      { property: "og:description", content: "Uma nova experiência para os sabores clássicos do Refrigerante Esportivo." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://aumar.com.br/esportivo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex" },
    ],
    links: [
      { rel: "canonical", href: "https://aumar.com.br/esportivo" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Anton&family=Archivo:wght@400;600;800&display=swap" },
      { rel: "stylesheet", href: esportivoCss },
      { rel: "preload", as: "image", href: A + FLAVORS[0]!.img },
    ],
  }),
  component: Esportivo,
});

function Esportivo() {
  const [i, setI] = useState(0);
  const [menu, setMenu] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const f = FLAVORS[i] ?? FLAVORS[0]!;
  const go = useCallback((d: number) => setI((p) => (p + d + FLAVORS.length) % FLAVORS.length), []);

  // scroll-driven variables + reveal
  useEffect(() => {
    const el = root.current!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => el.style.setProperty("--sy", String(reduce ? 0 : Math.min(window.scrollY / window.innerHeight, 3))));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && e.target.classList.add("is-in")), { threshold: 0.15 });
    el.querySelectorAll(".nv-rv").forEach((n) => io.observe(n));
    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType !== "mouse") return;
      el.style.setProperty("--mx", String(e.clientX / innerWidth - 0.5));
      el.style.setProperty("--my", String(e.clientY / innerHeight - 0.5));
    };
    window.addEventListener("pointermove", onMove);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("pointermove", onMove); io.disconnect(); };
  }, []);

  // vertical scroll drives horizontal showcase (sticky pin, no wheel interception)
  const showRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [pinH, setPinH] = useState<number | null>(null);
  useEffect(() => {
    const sec = showRef.current, track = trackRef.current;
    if (!sec || !track) return;
    const mq = matchMedia("(prefers-reduced-motion: reduce)");
    let dist = 0, intro = 0, raf = 0;
    const measure = () => {
      if (mq.matches) { sec.classList.add("is-static"); setPinH(null); track.style.transform = ""; return; }
      sec.classList.remove("is-static");
      dist = Math.max(0, track.scrollWidth - track.clientWidth);
      intro = innerHeight * 0.25;
      setPinH(innerHeight + intro + dist + innerHeight * 0.15);
      update();
    };
    const update = () => {
      if (mq.matches) return;
      const top = -sec.getBoundingClientRect().top;
      const p = dist ? Math.min(1, Math.max(0, (top - intro) / dist)) : 0;
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      sec.style.setProperty("--p", String(p));
    };
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(update); };
    const ro = new ResizeObserver(measure);
    ro.observe(track); ro.observe(document.documentElement);
    window.addEventListener("scroll", onScroll, { passive: true });
    mq.addEventListener("change", measure);
    measure();
    return () => { ro.disconnect(); window.removeEventListener("scroll", onScroll); mq.removeEventListener("change", measure); cancelAnimationFrame(raf); };
  }, []);

  // swipe
  const tx = useRef<number | null>(null);

  return (
    <div ref={root} className="nv" style={{ "--c1": f.c1, "--c2": f.c2, "--ink": f.ink } as React.CSSProperties}>
      <header className="nv-hd">
        <a href="/esportivo" className="nv-logo" aria-label="Esportivo — início"><img src={A + "eb7cfd047e17f3c7.png"} alt="Refrigerantes Esportivo" width={56} height={57} /></a>
        <nav className={"nv-nav" + (menu ? " open" : "")} aria-label="Principal">
          <a href="#sabores" onClick={() => setMenu(false)}>Sabores</a>
          <a href={SITE + "/nossa-historia/"}>A Esportivo</a>
          <a href={SITE + "/produtos/"}>Produtos</a>
          <a href={SITE + "/trabalhe-conosco/"}>Trabalhe Conosco</a>
          <a href={IG} target="_blank" rel="noreferrer">Contato</a>
        </nav>
        <span className="nv-badge">Conceito</span>
        <button className="nv-burger" aria-expanded={menu} aria-label={menu ? "Fechar menu" : "Abrir menu"} onClick={() => setMenu(!menu)}><span /><span /></button>
      </header>

      <section className="nv-hero" id="sabores" aria-roledescription="carrossel" aria-label="Sabores Esportivo"
        onTouchStart={(e) => (tx.current = e.touches[0]?.clientX ?? null)}
        onTouchEnd={(e) => { if (tx.current == null) return; const d = (e.changedTouches[0]?.clientX ?? tx.current) - tx.current; if (Math.abs(d) > 50) go(d < 0 ? 1 : -1); tx.current = null; }}>
        <div className="nv-glow" aria-hidden />
        <div className="nv-bubbles" aria-hidden>{Array.from({ length: 18 }, (_, k) => <i key={k} style={{ "--k": k } as React.CSSProperties} />)}</div>
        <h1 className="nv-mega" aria-label="Esportivo"><span>ESPOR</span><span>TIVO</span></h1>
        <div className="nv-stage">
          {FLAVORS.map((x, k) => (
            <img key={x.id} src={A + x.img} alt={k === i ? `Garrafa 2L Esportivo sabor ${x.name}` : ""} aria-hidden={k !== i}
              className={"nv-bottle" + (k === i ? " on" : "")} width={410} height={678} loading={k === 0 ? "eager" : "lazy"} decoding="async" />
          ))}
          <div className="nv-shadow" aria-hidden />
        </div>
        <div className="nv-info" aria-live="polite">
          <p className="nv-kicker">Seu ritmo. Seu sabor.</p>
          <h2 key={f.id} className="nv-name">{f.name}</h2>
          <p className="nv-tag">{f.tag}</p>
          <p className="nv-text">{f.text}</p>
        </div>
        <div className="nv-ctrl" role="group" aria-label="Escolher sabor"
          onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}>
          <button className="nv-arrow" onClick={() => go(-1)} aria-label="Sabor anterior">←</button>
          <div className="nv-dots">
            {FLAVORS.map((x, k) => (
              <button key={x.id} aria-pressed={k === i} aria-label={x.name} onClick={() => setI(k)} style={{ "--d": x.c2 } as React.CSSProperties}>
                <span>{x.name}</span>
              </button>
            ))}
          </div>
          <button className="nv-arrow" onClick={() => go(1)} aria-label="Próximo sabor">→</button>
        </div>
        <a href="#mergulho" className="nv-scroll"><span>Role</span><i /></a>
      </section>

      <section className="nv-dive" id="mergulho">
        <div className="nv-water" aria-hidden>{f.name.toUpperCase()}</div>
        <div className="nv-dive-in nv-rv">
          <p className="nv-kicker">Mergulhe</p>
          <h2>Gelado, borbulhante, <em>{f.name.toLowerCase()}.</em></h2>
          <p>Abra, ouça o chiado e sirva no copo cheio de gelo. O resto é com você.</p>
        </div>
        <img className="nv-dive-bottle nv-rv" src={A + f.img} alt="" loading="lazy" width={410} height={678} />
      </section>

      <section className="nv-story">
        <div className="nv-story-l nv-rv">
          <p className="nv-kicker">Tradição</p>
          <h2>Sabor que passa de geração em geração.</h2>
        </div>
        <div className="nv-story-r nv-rv">
          <p>A Esportivo faz parte das mesas, festas e encontros de muita gente. Uma marca de família, com sabores que viraram lembrança.</p>
          <a className="nv-btn ghost" href={SITE + "/nossa-historia/"}>Conheça nossa história</a>
        </div>
        <img className="nv-story-img nv-rv" src={A + "87a43d8196b42c63.webp"} alt="Linha completa de produtos Esportivo" loading="lazy" width={1669} height={1072} />
      </section>

      <section className="nv-show" ref={showRef} aria-label="Vitrine de produtos" style={pinH ? { height: pinH } : undefined}>
        <div className="nv-pin">
          <div className="nv-show-head">
            <h2>A linha completa</h2>
            <p className="nv-show-hint" aria-hidden>Continue rolando →</p>
          </div>
          <div className="nv-track" ref={trackRef}>
            {[...FLAVORS.map((x) => [x.name, x.img] as const), ...SHOWCASE].map(([n, src], k) => (
              <figure key={n} className="nv-card" style={{ "--k": k } as React.CSSProperties}>
                <img src={A + src} alt={`Esportivo ${n}`} loading="lazy" decoding="async" width={410} height={678} />
                <figcaption>{n}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="nv-end">
        <h2 className="nv-rv">Escolha o seu.<br />Viva o seu ritmo.</h2>
        <div className="nv-end-cta nv-rv">
          <a className="nv-btn" href={SITE + "/produtos/"}>Ver todos os produtos</a>
          <a className="nv-btn ghost" href={IG} target="_blank" rel="noreferrer">Instagram</a>
          <a className="nv-btn ghost" href={SPOTIFY} target="_blank" rel="noreferrer">Playlist no Spotify</a>
          <a className="nv-btn ghost" href={FB} target="_blank" rel="noreferrer">Facebook</a>
        </div>
        <footer className="nv-ft">
          <img src={A + "eb7cfd047e17f3c7.png"} alt="" width={40} height={41} loading="lazy" />
          <span>Refrigerantes Esportivo · Conceito de nova experiência</span>
          <a href={SITE + "/trabalhe-conosco/"}>Trabalhe Conosco</a>
        </footer>
      </section>
    </div>
  );
}
