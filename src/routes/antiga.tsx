import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";
import { ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, X, MessageCircle, Instagram, Facebook, Linkedin } from "lucide-react";
import { clientLogos } from "@/lib/client-logos";
import hrzLight from "@/assets/aumar-hrz-light.png.asset.json";
import icoLight from "@/assets/aumar-ico-light.png.asset.json";
import bg from "@/assets/aumar-bg.jpg.asset.json";

export const Route = createFileRoute("/antiga")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Aumar | Agência de Marketing Holístico" },
      { name: "description", content: "A Aumar integra identidade, pessoas, experiência e presença digital para fazer marcas crescerem por inteiro." },
      { name: "robots", content: "noindex, nofollow" },
      { property: "og:title", content: "Aumar | Agência de Marketing Holístico" },
      { property: "og:description", content: "Marketing holístico com metodologia própria para revelar e fortalecer marcas por inteiro." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

const reveal = {
  hidden: { opacity: 0, y: 40 },
  show: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

const PORTE_OPTIONS = [
  "Estruturando o orçamento — até R$ 1 milhão de faturamento anual, ainda sem investimento estruturado em marketing",
  "Em crescimento — R$ 1 a 10 milhões de faturamento, já investe até R$ 5 mil por mês em marketing",
  "Consolidada — R$ 10 a 50 milhões de faturamento, investe de R$ 5 a 20 mil por mês",
  "Grande porte — acima de R$ 50 milhões de faturamento, investe acima de R$ 20 mil por mês em marketing",
];

// Divisor em onda suave entre seções de cores diferentes.
function WaveDivider({ fill, position = "bottom" }: { fill: string; position?: "top" | "bottom" }) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-x-0 z-10 h-10 sm:h-16 ${
        position === "top"
          ? "top-0 -translate-y-[1px] rotate-180"
          : "bottom-0 translate-y-[1px]"
      }`}
    >
      <svg viewBox="0 0 1440 100" preserveAspectRatio="none" className="h-full w-full">
        <path
          d="M0,40 C240,90 480,0 720,30 C960,60 1200,100 1440,50 L1440,100 L0,100 Z"
          fill={fill}
        />
      </svg>
    </div>
  );
}

// Linha divisória em onda suave para substituir qualquer linha reta no site.
function WaveLine({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`w-full overflow-hidden leading-none py-1 ${className}`}>
      <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className="block w-full h-3 text-[#D3B9A8]">
        <path
          d="M0,12 C150,22 350,2 500,12 C650,22 900,2 1050,12 C1125,17 1170,14 1200,12"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

// Underline em onda para navegação e links ativos
function WaveUnderline({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 12" preserveAspectRatio="none" className={`h-2 w-full ${className}`}>
      <path
        d="M0,6 C25,11 50,1 75,6 C87.5,8.5 95,7 100,6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function AuraCursor() {
  const x = useMotionValue(-500);
  const y = useMotionValue(-500);
  const sx = useSpring(x, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 60, damping: 20, mass: 0.6 });
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setEnabled(mq.matches);
    if (!mq.matches) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);
  if (!enabled) return null;
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed left-0 top-0 z-[1] h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 mix-blend-screen blur-3xl"
      style={{
        x: sx,
        y: sy,
        background:
          "radial-gradient(circle, rgba(250,237,195,0.28), rgba(163,112,55,0.12) 40%, transparent 70%)",
      }}
    />
  );
}

export function Index() {
  const { scrollYProgress } = useScroll();
  const auraRotate = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const heroY = useTransform(scrollYProgress, [0, 0.3], [0, -80]);
  const [active, setActive] = useState<string>("");
  const [form, setForm] = useState({ nome: "", email: "", mensagem: "" });
  const [sent, setSent] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<boolean>(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPrumoModalOpen, setIsPrumoModalOpen] = useState(false);
  const [isPrivacyModalOpen, setIsPrivacyModalOpen] = useState(false);
  const [prumoForm, setPrumoForm] = useState({
    nomeEmpresa: "",
    social: "",
    porte: "",
    historico: "",
    sensacao: "",
  });
  const [prumoStatus, setPrumoStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [activeClientLogo, setActiveClientLogo] = useState<string | null>(null);
  const marqueeRef = useRef<HTMLDivElement | null>(null);
  const marqueeTimeoutRef = useRef<number | null>(null);
  const [marqueePaused, setMarqueePaused] = useState(false);

  // Rolagem automática do carrossel de logos — pausa no hover/foco ou ao usar setas.
  useEffect(() => {
    const el = marqueeRef.current;
    if (!el) return;
    let rafId: number;
    let last = performance.now();
    const tick = (now: number) => {
      if (!marqueePaused) {
        const delta = now - last;
        el.scrollLeft += delta * 0.04; // ~40 px/s
        const loopPoint = el.scrollWidth / 2;
        if (loopPoint && el.scrollLeft >= loopPoint) el.scrollLeft = 0;
      }
      last = now;
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [marqueePaused]);

  const handleMarqueeArrow = (direction: 1 | -1) => {
    const el = marqueeRef.current;
    if (!el) return;
    const firstItem = el.querySelector(".client-logo-item") as HTMLElement | null;
    if (!firstItem) return;
    const style = getComputedStyle(firstItem);
    const gap = (parseFloat(style.marginLeft) || 0) + (parseFloat(style.marginRight) || 0);
    const step = (firstItem.offsetWidth + gap) * 3;
    el.scrollBy({ left: direction * step, behavior: "smooth" });
    setMarqueePaused(true);
    if (marqueeTimeoutRef.current) window.clearTimeout(marqueeTimeoutRef.current);
    marqueeTimeoutRef.current = window.setTimeout(() => setMarqueePaused(false), 1200);
  };

  useEffect(() => {
    if (menuOpen || isPrumoModalOpen || isPrivacyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen, isPrumoModalOpen, isPrivacyModalOpen]);

  useEffect(() => {
    const ids = ["somos", "fazemos", "quem", "contato"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const navItems = [
    { id: "somos", label: "O que somos" },
    { id: "fazemos", label: "O que fazemos" },
    { id: "quem", label: "Pra quem somos" },
    { id: "contato", label: "Contato" },
  ];

  const jornadaEtapas = [
    { num: "1", nome: "Essência" },
    { num: "2", nome: "Vibração" },
    { num: "3", nome: "Psicologia" },
    { num: "4", nome: "Narrativa" },
    { num: "5", nome: "Experiência" },
    { num: "6", nome: "Design sensorial" },
    { num: "7", nome: "Ritual" },
    { num: "8", nome: "Comunidade" },
    { num: "9", nome: "Expansão" },
  ];

  const pessoas = [
    {
      nome: "Dani Valente",
      funcao: "CHO Holística e Diretora Criativa",
      frase: "Enxerga e sente antes de ouvir. Vê a empresa e as pessoas como uma coisa só, e é esse olhar que aprova cada arte, cada experiência e cada filme antes de sair da Aumar.",
      foto: "/dani-valente.jpg",
    },
    {
      nome: "Bruno Valente",
      funcao: "conselheiro mentor de empresa",
      frase: "Já viu esse filme antes, então prefere apontar o caminho a atravessar ele de novo por você. Pergunta mais do que responde.",
      foto: "/bruno-valente.jpg",
    },
    {
      nome: "Gui Braga",
      funcao: "nosso designer",
      frase: "Transforma ideia solta em forma que se sustenta. Se uma marca tem alma, é porque alguém desenhou um jeito dela mostrar isso.",
      foto: "/gui-braga.jpg",
    },
    {
      nome: "Pri Penteado",
      funcao: "gestora de projetos",
      frase: "Segura o prazo sem deixar cair o cuidado. Ninguém percebe o trabalho dela até perceber que nada deu errado. Atenção aos detalhes.",
      foto: "/pri-penteado.jpg",
    },
    {
      nome: "Carol Reis",
      funcao: "executiva de contas",
      frase: "Traduz o que o cliente sente antes de ele conseguir explicar em palavras. É a ponte entre quem pede e quem entrega.",
      foto: "/carol-reis.jpg",
    },
    {
      nome: "Renê",
      funcao: "especialista em IA",
      frase: "Usa a inteligência artificial para acelerar processos, lapidar o melhor do olhar humano sem abrir mão da estratégia, da criatividade.",
      foto: "/rene.jpg",
    },
    {
      nome: "Wiliam Jamal",
      funcao: "Social Media e Tráfego Pago",
      frase: "Sabe a hora certa de colocar cada coisa na frente de quem precisa ver. Sem isso, a alma da marca fica bonita e ninguém encontra.",
      foto: "/wiliam-jamal.jpg",
    },
    {
      nome: "Rodrigo",
      funcao: "Videomaker",
      frase: "Filma o que fica difícil de contar só com palavra. Um gesto, uma pausa, o jeito que alguém olha pra câmera.",
      foto: "/rodrigo.jpg",
    },
    {
      nome: "Tia Edite",
      funcao: "Personal Chef",
      frase: "Antes da reunião começar, a casa já anuncia ela pelo cheiro. Cozinha pensando em quem vai comer, do jeito que só quem gosta de gente cozinha.",
      foto: "/tia-edite.jpg",
    },
    {
      nome: "Milena",
      funcao: "Marketplace Manager",
      frase: "Cuida da experiência do cliente do primeiro clique até bem depois da compra fechada. Pra ela, atendimento continua existindo mesmo quando o pedido já saiu.",
      foto: "/milena.jpg",
    },
    {
      nome: "Fernando",
      funcao: "Financeiro e Administrativo",
      frase: "Administra a empresa com o mesmo carinho que cuida da própria casa. Cada número fechado carrega uma tranquilidade que ele constrói em silêncio.",
      foto: "/fernando.jpg",
    },
    {
      nome: "Benê",
      funcao: "Governanta",
      frase: "Prepara o espaço com tanto carinho que dá pra sentir antes mesmo de entrar. Casa arrumada de verdade a gente sente no corpo, antes de reparar com os olhos.",
      foto: "/bene.jpg",
    },
    {
      nome: "Luiz Henrique",
      funcao: "Mentor de Posicionamento",
      frase: "Enxerga de fora o que ninguém consegue ver de dentro, com a calma de quem já ajudou muita gente a achar o próprio caminho.",
      foto: "/luiz-henrique.jpg",
    },
    {
      nome: "Bela",
      funcao: "Mascote de quatro patas",
      frase: "Sente a energia de cada pessoa que entra e muda o clima da sala só de chegar perto. A alma dela contagia todo mundo antes de qualquer palavra ser dita.",
      foto: "/bela.jpg",
    },
    {
      nome: "Lucas Vargas",
      funcao: "Facilities",
      frase: "Cada luz no ponto certo e a grama sempre cortada têm a mão dele por trás. O ambiente funciona porque tem as mãos dele dando o toque final.",
      foto: "/lucas-vargas.jpg",
    },
  ];

  return (
    <div
      className="relative min-h-screen overflow-x-clip font-[family-name:var(--font-sans)] text-[color:var(--color-brand-bege)]"
      style={{
        backgroundColor: "#7D3318",
        backgroundImage: `url(${bg.url})`,
        backgroundRepeat: "repeat",
        backgroundSize: "600px auto",
      }}
    >
      <AuraCursor />
      <motion.div
        aria-hidden
        className="fixed left-1/2 top-1/2 -z-0 h-[80vmin] w-[80vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-[0.07]"
        style={{
          rotate: auraRotate,
          background:
            "conic-gradient(from 0deg, transparent, #FAEDC3 30%, transparent 55%, #A37037 80%, transparent)",
        }}
      />

      {/* MENU FIXO (STICKY) */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-30 relative overflow-hidden pb-12 sm:pb-14"
      >
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full drop-shadow-[0_8px_10px_rgba(74,34,19,0.18)]"
          viewBox="0 0 1440 180"
          preserveAspectRatio="none"
        >
          <path
            d="M0 0H1440V116C1300 148 1174 151 1038 126C884 98 752 104 612 137C450 175 278 164 0 124V0Z"
            fill="#7D3318"
            fillOpacity="0.96"
          />
        </svg>
        <div className="relative z-10 mx-auto flex max-w-6xl items-center justify-between px-5 py-6 sm:px-6 sm:py-7 md:px-10 md:py-8">
          <div className="flex flex-col items-center gap-1.5">
            <motion.img
              src="/logo-aumar-claro.png"
              alt="Aumar - Marketing Holístico"
              className="h-8 w-auto object-contain sm:h-9 md:h-10"
              whileHover={{ scale: 1.04 }}
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            />
            <span className="text-[8px] font-light uppercase tracking-[0.32em] text-[#FAEDC3]/85 sm:text-[9px]">
              Marketing Holístico
            </span>
          </div>

          <nav className="hidden gap-8 text-[11px] font-light uppercase tracking-[0.25em] text-[#EDDFD6]/80 md:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={`group relative py-1 transition-colors ${
                    isActive ? "text-[#FAEDC3] font-light" : "hover:text-[#FAEDC3]"
                  }`}
                >
                  <span>{item.label}</span>
                  <div
                    className={`absolute -bottom-1 left-0 w-full text-[#FAEDC3] transition-transform duration-300 ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  >
                    <WaveUnderline className="text-[#FAEDC3]" />
                  </div>
                </a>
              );
            })}
          </nav>
          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="relative z-40 flex h-10 w-10 items-center justify-center rounded-full border border-[#FAEDC3]/30 text-[#FAEDC3] md:hidden"
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-3 w-5">
              <span
                className={`absolute left-0 top-0 h-[2px] w-full bg-current transition-transform duration-300 ${
                  menuOpen ? "translate-y-[5px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-[2px] w-full bg-current transition-transform duration-300 ${
                  menuOpen ? "-translate-y-[5px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <motion.div
        initial={false}
        animate={{ opacity: menuOpen ? 1 : 0, pointerEvents: menuOpen ? "auto" : "none" }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-20 flex flex-col items-center justify-center gap-8 bg-[#7D3318]/98 backdrop-blur-lg md:hidden"
      >
        <div className="absolute top-20 flex flex-col items-center gap-1.5 text-center">
          <img
            src="/logo-aumar-claro.png"
            alt="Aumar - Marketing Holístico"
            className="h-9 w-auto object-contain"
          />
          <span className="text-[9px] font-light uppercase tracking-[0.3em] text-[#FAEDC3]/80">
            Marketing Holístico
          </span>
        </div>
        {navItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setMenuOpen(false)}
            className="font-[family-name:var(--font-sans)] text-2xl font-light uppercase tracking-[0.18em] text-[#FAEDC3] transition-opacity hover:opacity-80"
          >
            {item.label}
          </a>
        ))}
      </motion.div>

      {/* 1 · HERO */}
      <section className="hero-copper-bg relative z-10 overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
          style={{
            backgroundImage: `url(${bg.url})`,
            backgroundRepeat: "repeat",
            backgroundSize: "600px auto",
          }}
        />
        {/* Camada de micro-textura escovada e brilho metálico acobreado */}
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none opacity-30 mix-blend-soft-light"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255,220,175,0.08) 0px, rgba(255,220,175,0.08) 2px, transparent 2px, transparent 6px), repeating-linear-gradient(-45deg, rgba(125,51,24,0.15) 0px, rgba(125,51,24,0.15) 2px, transparent 2px, transparent 8px)",
          }}
        />
        <motion.div
          style={{ y: heroY }}
          className="relative z-10 mx-auto flex max-w-4xl flex-col items-center px-5 pb-24 pt-16 text-center sm:px-6 sm:pb-32 sm:pt-24 md:pb-36 md:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="mb-9 w-full max-w-[620px] sm:mb-11"
          >
            <img
              src="/logo-aumar-claro.png"
              alt="Aumar"
              className="h-auto w-full object-contain"
            />
            <p className="ml-[18%] mt-2 text-center text-[9px] font-light uppercase tracking-[0.38em] text-[#FAEDC3] sm:mt-3 sm:text-[11px] md:text-xs">
              Marketing Holístico
            </p>
          </motion.div>
          <h1 className="font-[family-name:var(--font-sans)] font-light text-[2.5rem] leading-[1.1] tracking-[-0.02em] text-[#FAEDC3] sm:text-5xl md:text-6xl lg:text-7xl">
            {["Marketing holístico não existia.", "A Aumar criou."].map((line, i) => (
              <motion.span
                key={line}
                custom={i}
                initial="hidden"
                animate="show"
                variants={reveal}
                className="block"
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.7 }}
            className="mx-auto mt-6 max-w-xl text-[15px] font-light leading-[1.75] text-[#EDDFD6]/90 sm:mt-8 sm:text-base"
          >
            Juntamos o que nenhuma outra agência põe lado a lado: a exatidão de quem mede, e a profundidade de quem sente. É isso que chamamos de marketing holístico: nossa metodologia própria pra fazer sua marca crescer de verdade, em identidade, pessoas, experiência e presença digital.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-10 flex flex-col items-center gap-5 sm:mt-12 sm:flex-row sm:justify-center sm:gap-6"
          >
            <motion.a
              href="#fazemos"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[50px] items-center justify-center rounded-sm bg-[#FAEDC3] px-8 py-4 text-[11px] font-light uppercase tracking-[0.24em] text-[#7D3318] shadow-sm transition-colors hover:bg-white"
            >
              Quero fazer minha marca prosperar
            </motion.a>
            <motion.button
              onClick={() => setIsPrumoModalOpen(true)}
              whileHover={{ opacity: 0.8 }}
              className="inline-flex min-h-[50px] items-center justify-center text-[12px] font-light uppercase tracking-[0.16em] text-[#EDDFD6] underline underline-offset-8 transition-opacity"
            >
              Medir o Prumo da minha marca
            </motion.button>
          </motion.div>
        </motion.div>
        <WaveDivider fill="#EDDFD6" />
      </section>

      {/* 2 · FAIXA DE PROVA SOCIAL */}
      <section className="relative z-10 bg-[#EDDFD6] py-16 sm:py-20">
        <WaveDivider fill="#EDDFD6" position="top" />
        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 md:px-10">
          <p className="mb-5 text-[13px] uppercase tracking-[0.3em] text-[#A37037] font-light sm:text-sm">
            Marcas que confiam na Aumar
          </p>
        </div>

        <div className="relative mt-8">
          <button
            type="button"
            aria-label="Ver logos anteriores"
            onClick={() => handleMarqueeArrow(-1)}
            className="absolute left-2 sm:left-4 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#7D3318] text-[#EDDFD6] shadow-md transition hover:scale-105 hover:bg-[#5C2611] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D3318]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div
            ref={marqueeRef}
            className="client-logo-marquee flex overflow-x-auto"
            aria-label="Clientes da Aumar"
            onMouseEnter={() => setMarqueePaused(true)}
            onMouseLeave={() => setMarqueePaused(false)}
            onFocusCapture={() => setMarqueePaused(true)}
            onBlurCapture={() => setMarqueePaused(false)}
          >
            <div className="client-logo-track flex w-max items-center">
              {[...clientLogos, ...clientLogos].map((logo, index) => {
                const itemKey = `${logo.name}-${index}`;
                const isActive = activeClientLogo === itemKey;
                return (
                  <button
                    key={itemKey}
                    type="button"
                    aria-label={`Logo ${logo.name}`}
                    onClick={() => setActiveClientLogo(isActive ? null : itemKey)}
                    onBlur={() => setActiveClientLogo(null)}
                    className={`client-logo-item group mx-3 flex h-28 w-52 shrink-0 items-center justify-center bg-transparent p-5 sm:mx-4 sm:h-32 sm:w-60 ${isActive ? "is-active" : ""}`}
                  >
                    <img
                      src={logo.url}
                      alt={logo.name}
                      loading="lazy"
                      className="client-logo-image h-full w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            aria-label="Ver próximos logos"
            onClick={() => handleMarqueeArrow(1)}
            className="absolute right-2 sm:right-4 top-1/2 z-20 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full bg-[#7D3318] text-[#EDDFD6] shadow-md transition hover:scale-105 hover:bg-[#5C2611] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7D3318]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-auto max-w-5xl px-5 text-center sm:px-6 md:px-10">
          <p className="mt-8 text-[12px] uppercase tracking-[0.22em] font-light text-[#7D3318] sm:text-[13px]">
            Mais de 15 anos organizando marca de empresa que decidiu crescer.
          </p>
        </div>
        <WaveDivider fill="#EDDFD6" position="bottom" />
      </section>

      {/* 3 · DEPOIMENTO (PENDENTE DE DADO REAL) */}
      <section className="relative z-10 bg-[#EDDFD6] py-16 sm:py-24">
        <WaveDivider fill="#EDDFD6" position="top" />
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl bg-white/40 p-8 sm:p-12 backdrop-blur-sm shadow-sm"
          >
            <p className="text-[10px] font-light uppercase tracking-[0.3em] text-[#A37037] mb-6">
              Depoimento · [Pendente de dado real]
            </p>
            <blockquote className="font-[family-name:var(--font-sans)] text-lg md:text-xl font-light italic text-[#4A2213] leading-relaxed">
              "[Trecho do depoimento, direto, sem enfeite, o que o cliente realmente disse]"
            </blockquote>
            <p className="mt-6 text-xs font-light uppercase tracking-[0.2em] text-[#7D3318]">
              [Nome do cliente], [cargo] na [empresa]
            </p>
          </motion.div>
        </div>
        <WaveDivider fill="#EDDFD6" position="bottom" />
      </section>

      {/* 4 · SEÇÃO 1 · O QUE SOMOS */}
      <section
        id="somos"
        className="relative z-10 scroll-mt-24 overflow-hidden bg-[#EDDFD6] md:scroll-mt-28"
      >
        <WaveDivider fill="#EDDFD6" position="top" />
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-28 md:px-10 md:py-36">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-8 text-sm font-light uppercase tracking-[0.25em] text-[#A37037] sm:mb-12"
          >
            O que somos
          </motion.p>

          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-[family-name:var(--font-sans)] font-light text-2xl leading-[1.5] text-[#4A2213] lg:col-span-7 sm:text-3xl md:text-4xl"
            >
              Marca não é logo, nem post bonito.<br />É a sua empresa inteira: as pessoas que a carregam, a experiência que ela entrega, e como ela se porta no digital.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="lg:col-span-5 lg:col-start-8 lg:pl-10 lg:self-center"
            >
              <div className="space-y-5 text-base font-light leading-[1.75] text-[#6B5A4E] sm:text-lg">
                <p>Aumar nasce do encontro entre duas naturezas que raramente convivem: a exatidão de quem mede, e a profundidade de quem sente.</p>
                <p><span className="text-[#C75B3B]">Au</span> vem de aura, a energia que uma marca emite antes de dizer qualquer palavra. <span className="text-[#1A4A6E]">Mar</span> vem de oceano, o que sustenta essa energia por baixo, em camadas que a superfície nunca mostra sozinha.</p>
              </div>
            </motion.div>
          </div>
          <div className="mt-12 max-w-4xl space-y-6 text-base font-light leading-[1.8] text-[#6B5A4E] sm:mt-16 sm:text-lg">
            <p>O símbolo da Aumar carrega as duas coisas ao mesmo tempo: um mostrador, como o de quem calibra e mede com precisão; e uma concha, que cresce em espiral, camada sobre camada, como tudo que é vivo. Marca também cresce assim. E também pode, e deve, ser medida assim.</p>
            <p>É desse encontro que nascem as três dimensões que sustentam cada projeto: a energia que a marca transmite, a profundidade do que ela realmente é, e a experiência de como as pessoas a vivem no dia a dia. A maioria das agências escolhe um lado, o racional ou o sensível, e abandona o outro. A Aumar decidiu ficar exatamente no centro, porque é ali que mora o que é raro.</p>
            <p>Não existia um nome pra isso. Por isso chamamos de marketing holístico: não porque é uma categoria que já estava no mercado, mas porque foi a forma que a Aumar encontrou de tratar marca como o que ela realmente é: a empresa inteira, medida e sentida ao mesmo tempo.</p>
            <p>A energia da Aumar é forte, é profunda, e carrega uma identidade que não se repete. Nenhuma outra marca, nenhuma outra pessoa consegue copiar, porque isso não sai de fórmula pronta, sai de gente de verdade.</p>
          </div>
        </div>
        <WaveDivider fill="#EDDFD6" position="bottom" />
      </section>

      {/* 5 · PESSOAS DA NOSSA ALMA · continuação de #somos */}
      <section
        id="pessoas"
        className="relative z-10 scroll-mt-24 overflow-hidden bg-[#EDDFD6] py-16 text-[#4A2213] sm:py-24 md:scroll-mt-28"
      >
        <div className="mx-auto max-w-5xl px-5 sm:px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 max-w-2xl sm:mb-16"
          >
            <p className="text-sm font-light uppercase tracking-[0.25em] text-[#A37037] mb-2">
              Pessoas da nossa alma
            </p>
            <h2 className="font-[family-name:var(--font-sans)] text-2xl font-light text-[#7D3318] sm:text-3xl">
              Toda marca com alma nasce de gente com alma. Aqui está quem cuida da sua.
            </h2>
          </motion.div>

          <div className="relative overflow-hidden rounded-2xl px-5 py-10 sm:px-8 sm:py-14">
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 180"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 top-16 h-28 w-full text-[#A37037]/25 sm:top-20 sm:h-36"
            >
              <path
                d="M-20 92 C100 18 220 18 340 92 S580 166 700 92 S940 18 1060 92 S1300 166 1420 92"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
            <div className="relative grid grid-cols-2 gap-x-5 gap-y-12 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-6 lg:gap-y-14">
            {pessoas.map((pessoa, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: idx * 0.08 }}
                className={`flex min-w-0 flex-col items-center text-center ${idx % 2 === 1 ? "sm:translate-y-6" : ""}`}
              >
                <div className="relative z-10 h-20 w-20 overflow-hidden rounded-full border-2 border-[#A37037]/45 bg-[#EDDFD6] shadow-md sm:h-24 sm:w-24">
                  <img
                    src={pessoa.foto}
                    alt={pessoa.nome}
                    className="h-full w-full object-cover"
                    onError={(e) => {
                      // Fallback elegante com avatar por iniciais caso a imagem de perfil não tenha sido enviada ainda
                      e.currentTarget.style.display = 'none';
                      const parent = e.currentTarget.parentElement;
                      if (parent && !parent.querySelector('.avatar-fallback')) {
                        const fallback = document.createElement('div');
                        fallback.className = 'avatar-fallback flex h-full w-full items-center justify-center font-light text-lg text-[#FAEDC3] bg-[#4A2213]';
                        fallback.innerText = pessoa.nome.split(' ').map(n => n[0]).join('');
                        parent.appendChild(fallback);
                      }
                    }}
                  />
                </div>

                <div className="mt-4">
                  <h3 className="font-[family-name:var(--font-sans)] text-base font-bold text-[#7D3318] sm:text-lg">
                    {pessoa.nome}
                  </h3>
                  <p className="mt-1 text-[11px] font-light uppercase tracking-[0.2em] text-[#7D3318]/70">
                    {pessoa.funcao}
                  </p>
                </div>
                <p className="mt-3 font-[family-name:var(--font-sans)] text-xs font-light leading-relaxed text-[#6B5A4E] sm:text-sm">
                  {pessoa.frase}
                </p>
              </motion.div>
            ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mt-12 rounded-xl bg-[#FAEDC3]/40 p-6 sm:p-8 border border-[#A37037]/20"
          >
            <p className="font-[family-name:var(--font-sans)] text-sm leading-[1.8] text-[#6B5A4E] sm:text-base">
              A gente usa IA pra deixar o operacional mais rápido. Mas o que sustenta diagnóstico, estratégia e decisão vem de gente. Por isso não fazemos marketing igual pra todo mundo: cada marca tem uma alma diferente, e isso nenhuma máquina inventa sozinha.
            </p>
          </motion.div>
        </div>
        <WaveDivider fill="#EDDFD6" position="bottom" />
      </section>

      {/* 6 · SEÇÃO 2 · O QUE FAZEMOS */}
      <section
        id="fazemos"
        className="paper-premium relative z-10 scroll-mt-24 overflow-hidden md:scroll-mt-28"
      >
        <WaveDivider fill="#EDDFD6" position="top" />
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-28 md:px-10 md:py-36">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="max-w-2xl"
          >
            <p className="mb-4 text-base font-light uppercase tracking-[0.25em] text-[#7D3318] sm:text-lg">
              O que fazemos
            </p>
            <p className="text-lg font-light leading-[1.8] text-[#7A6A5E] sm:text-xl">
              Marca nasce de Pessoas e Experiência, multiplicadas pelo Digital. Sem as duas primeiras, não há o que multiplicar. Por isso a gente começa pelo furo, antes de tentar encher mais rápido.
            </p>
          </motion.div>

          <div className="mt-16 sm:mt-20">
            {/* ITEM 01 */}
            <ItemPrumo onOpenModal={() => setIsPrumoModalOpen(true)} />

            {/* ITEM 02 */}
            <ItemProjetoExperiencia />

            {/* ITEM 03 */}
            <ItemProjetoEstrategia />
          </div>
        </div>
        <WaveDivider fill="#EDDFD6" position="bottom" />
      </section>

      {/* METODOLOGIA AUMAR */}
      <section className="relative z-10 overflow-hidden bg-[#EDDFD6]">
        <div className="mx-auto max-w-5xl px-5 py-20 sm:px-6 sm:py-28 md:px-10">
          <p className="text-sm font-light uppercase tracking-[0.25em] text-[#A37037]">Metodologia Aumar</p>
          <h2 className="mt-5 max-w-3xl text-3xl font-light leading-tight text-[#4A2213] sm:text-4xl">Sabe a nossa fórmula? Ela é a integração disso tudo aqui embaixo.</h2>
          <div className="mt-6 max-w-3xl space-y-4 text-base font-light leading-[1.8] text-[#6B5A4E]">
            <p>Estratégia de marca baseada em identidade, comportamento humano e simbologia.</p>
            <p>Não criamos apenas marketing. Revelamos a essência da marca e alinhamos ela com as pessoas certas.</p>
            <p>Isso acontece em quatro frentes que se somam e se multiplicam entre si. Nenhuma delas sozinha entrega o resultado completo.</p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Brand", "Tudo que diz respeito à identidade da marca: arquétipo e posicionamento."],
              ["People", "Leitura de quem faz a marca acontecer por dentro e de quem vive ela por fora, e o que isso revela sobre a identidade humana da empresa."],
              ["Experience", "Onde a marca se prova ao vivo: feiras, eventos corporativos, brindes e endomarketing."],
              ["Digital", "Onde a marca é encontrada e vivida no dia a dia: redes sociais, site, e-commerce, páginas e tráfego pago."],
            ].map(([title, copy]) => (
              <div key={title}>
                <h3 className="text-base font-light uppercase tracking-[0.16em] text-[#7D3318]">{title}</h3>
                <p className="mt-3 text-sm font-light leading-[1.7] text-[#6B5A4E]">{copy}</p>
              </div>
            ))}
          </div>
          <div className="mt-12 max-w-4xl space-y-4 text-base font-light leading-[1.8] text-[#6B5A4E]">
            <p>Brand dá a direção. People e Experience constroem a base. Digital multiplica o alcance de tudo isso. É por isso que a Aumar não separa marca de gente, nem gente de resultado.</p>
            <p>É isso que chamamos de marketing holístico: a marca trabalhada por inteiro — identidade, gente, experiência ao vivo e presença digital — nunca em pedaços soltos e desconectados entre si.</p>
          </div>
        </div>
      </section>

      {/* 6B · JORNADA AUMAR */}
      <section
        id="jornada"
        className="relative z-10 scroll-mt-24 overflow-hidden bg-[#7D3318] py-20 sm:py-28 md:scroll-mt-28"
      >
        <WaveDivider fill="#EDDFD6" position="top" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 45%, rgba(125,51,24,0.8) 0%, rgba(125,51,24,0.35) 70%, rgba(125,51,24,0) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 md:px-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-14 text-center sm:text-left"
          >
            <p className="mb-2 text-xs font-light uppercase tracking-[0.25em] text-[#FAEDC3]">
              COMO FAZEMOS, NA PRÁTICA
            </p>
            <h2 className="font-[family-name:var(--font-sans)] text-3xl font-light tracking-tight text-[#FAEDC3] sm:text-4xl md:text-5xl">
              A Jornada Aumar.
            </h2>
            <p className="mt-3 text-sm font-light text-[#EDDFD6]/90 sm:text-base">
              Assim como a concha cresce em espiral, camada sobre camada, cada marca percorre o mesmo movimento até se revelar por completo. São nove etapas, sempre nessa ordem, seja o projeto uma marca inteira ou uma única experiência.
            </p>
          </motion.div>

          {/* Grid estático 3x3 para leitura rápida */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jornadaEtapas.map((etapa, idx) => (
              <motion.div
                key={etapa.num}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.04 }}
                className="flex items-center gap-4 rounded-2xl border border-[#FAEDC3]/25 bg-[#A5502A] px-6 py-5 shadow-[0_6px_18px_rgba(0,0,0,0.18)] transition-all hover:border-[#FAEDC3]/50 hover:bg-[#B45B31]"
              >
                <span className="font-[family-name:var(--font-sans)] text-2xl font-light text-[#FAEDC3] shrink-0 sm:text-3xl">
                  {etapa.num}
                </span>
                <span className="font-[family-name:var(--font-sans)] text-sm font-light text-[#FFF3D6] sm:text-base">
                  {etapa.nome}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

        <WaveDivider fill="#7D3318" position="bottom" />
      </section>

      {/* 7 · SEÇÃO 3 · PRA QUEM SOMOS */}
      <section
        id="quem"
        className="relative z-10 scroll-mt-24 overflow-hidden md:scroll-mt-28"
        style={{ backgroundColor: "#7D3318" }}
      >
        <div className="relative mx-auto max-w-4xl px-5 py-24 text-center sm:px-6 sm:py-32 md:py-40">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="mb-8 text-2xl font-light uppercase tracking-[0.18em] text-[#FAEDC3] sm:mb-10 sm:text-3xl md:text-4xl"
          >
            Pra quem somos
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.1 }}
            className="mx-auto max-w-2xl space-y-6 text-[15px] font-light leading-[1.85] text-[#EDDFD6]/90 sm:text-lg sm:leading-[1.9]"
          >
            <p>
              Trabalhamos com marcas que estão prontas pra crescer de verdade. Empresas que entendem que investir em pessoas e em experiência é o que sustenta resultado no longo prazo, não só no próximo mês.
            </p>
            <p>
              Se você já decidiu construir algo que dura, e tem estrutura pra investir nisso, é aqui que a gente entra.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-10 sm:mt-14"
          >
            <motion.a
              href="#contato"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex min-h-[50px] items-center justify-center rounded-sm bg-[#FAEDC3] px-8 py-4 text-[11px] font-light uppercase tracking-[0.24em] text-[#7D3318] shadow-sm transition-colors hover:bg-white"
            >
              Quero crescer com propósito
              <ArrowRight className="ml-2 h-4 w-4" />
            </motion.a>
          </motion.div>
        </div>
        <WaveDivider fill="#EDDFD6" position="bottom" />
      </section>

      {/* 8 · SEÇÃO 4 · CONTATO (RODAPÉ) */}
      <section
        id="contato"
        className="relative z-10 scroll-mt-24 overflow-hidden bg-[#EDDFD6] md:scroll-mt-28"
      >
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="relative mx-auto grid max-w-6xl gap-10 px-5 py-20 sm:gap-14 sm:px-6 sm:py-28 md:grid-cols-[1fr_1fr] md:items-center md:gap-20 md:px-10 md:py-36"
        >
          <div>
            <p className="mb-4 text-sm font-light uppercase tracking-[0.25em] text-[#A37037]">
              Contato
            </p>
            <h2 className="font-[family-name:var(--font-sans)] font-light text-3xl leading-tight tracking-[-0.01em] text-[#4A2213] sm:text-4xl md:text-5xl">
              Toda marca tem um próximo patamar. Vamos construir o caminho até lá?
            </h2>

            <div className="mt-8 pt-8 relative">
              <p className="text-xs font-light uppercase tracking-[0.2em] text-[#A37037] mb-3">
                Prefere falar direto?
              </p>
              <a
                href="https://wa.me/5519986059558"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-light text-[#7D3318] hover:underline"
              >
                <MessageCircle className="h-4 w-4" />
                Chama no WhatsApp → +55 19 98605-9558
              </a>
            </div>
          </div>

          <div>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.9, delay: 0.2 }}
              onSubmit={async (e) => {
                e.preventDefault();
                if (form.nome.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(form.email) || form.mensagem.trim().length < 3) return;
                
                setIsSubmitting(true);
                setError(false);
                
                try {
                  await new Promise((resolve) => setTimeout(resolve, 1500));
                  setSent(true);
                } catch (err) {
                  setError(true);
                } finally {
                  setIsSubmitting(false);
                }
              }}
              className="rounded-sm bg-white/40 p-6 backdrop-blur-sm sm:p-8 md:p-10 shadow-sm"
            >
              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="flex min-h-[280px] flex-col items-center justify-center text-center"
                >
                  <div className="mb-6 h-px w-16 bg-[#A37037]" />
                  <p className="max-w-xs text-sm font-light leading-[1.7] text-[#7A6A5E]">
                    Recebemos. A gente volta assim que ler com calma.
                  </p>
                </motion.div>
              ) : error ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[280px] flex-col items-center justify-center text-center"
                >
                  <p className="max-w-xs text-sm font-light leading-[1.7] text-[#7A6A5E]">
                    Não foi dessa vez. Tenta de novo, ou escreve direto pra <span className="text-[#A37037]">contato@aumar.com</span>.
                  </p>
                  <button 
                    type="button"
                    onClick={() => setError(false)}
                    className="mt-6 text-[10px] font-light uppercase tracking-widest text-[#A37037] underline"
                  >
                    Tentar novamente
                  </button>
                </motion.div>
              ) : (
                <div className="space-y-5 sm:space-y-6">
                  {[
                    { key: "nome", label: "Nome", type: "text", placeholder: "Seu nome" },
                    { key: "email", label: "E-mail", type: "email", placeholder: "voce@email.com" },
                  ].map((f) => (
                    <div key={f.key}>
                      <label className="mb-2 block text-[10px] font-light uppercase tracking-[0.3em] text-[#A37037]">
                        {f.label}
                      </label>
                      <input
                        type={f.type}
                        required
                        maxLength={120}
                        placeholder={f.placeholder}
                        value={form[f.key as "nome" | "email"]}
                        onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
                        className="w-full bg-transparent py-2 text-base text-[#4A2213] placeholder:text-[#7A6A5E]/40 outline-none sm:text-sm"
                      />
                      <WaveLine className="text-[#A37037]/50 py-0" />
                    </div>
                  ))}
                  <div>
                    <label className="mb-2 block text-[10px] font-light uppercase tracking-[0.3em] text-[#A37037]">
                      Mensagem
                    </label>
                    <textarea
                      required
                      rows={3}
                      maxLength={500}
                      placeholder="Sua mensagem"
                      value={form.mensagem}
                      onChange={(e) => setForm({ ...form, mensagem: e.target.value })}
                      className="w-full resize-none bg-transparent py-2 text-base leading-[1.6] text-[#4A2213] placeholder:text-[#7A6A5E]/40 outline-none sm:text-sm"
                    />
                    <WaveLine className="text-[#A37037]/50 py-0" />
                  </div>
                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={!isSubmitting ? { scale: 1.01 } : {}}
                    whileTap={!isSubmitting ? { scale: 0.98 } : {}}
                    className={`mt-4 inline-flex min-h-[50px] w-full items-center justify-center rounded-sm bg-[#7D3318] px-8 py-4 text-[11px] font-light uppercase tracking-[0.24em] text-[#FAEDC3] shadow-sm transition-colors hover:bg-[#4A2213] sm:tracking-[0.28em] ${
                      isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                    }`}
                  >
                    {isSubmitting ? "Enviando..." : "Mandar mensagem"}
                  </motion.button>

                  <p className="mt-4 text-center text-[11px] text-[#7A6A5E]/70">
                    Ao enviar, você concorda com nossa{" "}
                    <button
                      type="button"
                      onClick={() => setIsPrivacyModalOpen(true)}
                      className="underline font-light hover:text-[#7D3318] transition-colors cursor-pointer"
                    >
                      política de privacidade
                    </button>
                    .
                  </p>
                </div>
              )}
            </motion.form>
          </div>
        </motion.div>
      </section>

      {/* RODAPÉ */}
      <footer className="relative z-10 bg-[#7D3318]">
        <WaveDivider fill="#EDDFD6" position="top" />
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-center gap-4 px-5 py-12 sm:px-6 sm:py-16 md:px-10">
          <div className="flex flex-col items-center justify-center gap-2">
            <img
              src="/logo-aumar-claro.png"
              alt="Aumar - Marketing Holístico"
              className="h-9 w-auto object-contain opacity-95 sm:h-10"
            />
            <span className="text-[10px] font-light uppercase tracking-[0.25em] text-[#FAEDC3]/80">
              Marketing Holístico
            </span>
          </div>

          <div className="mt-2 flex items-center gap-4 text-[#FAEDC3]">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAEDC3]/30 transition-colors hover:border-[#FAEDC3] hover:bg-[#FAEDC3]/10"
            >
              <Facebook className="h-4 w-4" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAEDC3]/30 transition-colors hover:border-[#FAEDC3] hover:bg-[#FAEDC3]/10"
            >
              <Instagram className="h-4 w-4" />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAEDC3]/30 transition-colors hover:border-[#FAEDC3] hover:bg-[#FAEDC3]/10"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
          <p className="mt-2 text-center text-[10px] font-light uppercase tracking-[0.2em] text-[#FAEDC3]/80">Aumar · Marketing Holístico · Brand · People · Experience</p>
        </div>
      </footer>

      {/* MODAL PRUMO */}
      <AnimatePresence>
        {isPrumoModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrumoModalOpen(false)}
              className="absolute inset-0 bg-[#7D3318]/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-[#A37037]/30 bg-[#7D3318] shadow-2xl"
            >
              <div className="max-h-[90vh] overflow-y-auto px-6 py-10 sm:px-10 sm:py-12">
                <button
                  type="button"
                  onClick={() => setIsPrumoModalOpen(false)}
                  className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#EDDFD6]/10 text-[#EDDFD6] transition-colors hover:bg-[#EDDFD6]/10"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="mb-10 text-center">
                  <p className="mb-4 text-[10px] font-light uppercase tracking-[0.35em] text-[#A37037] sm:text-[11px]">
                    Prumo
                  </p>
                  <h2 className="font-[family-name:var(--font-sans)] font-light text-3xl leading-tight text-[#FAEDC3] sm:text-4xl">
                    Prumo completo sob aplicação
                  </h2>
                  <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-[#EDDFD6]/70">
                    Com vagas limitadas por trimestre. Acompanhamos de perto, então não escala no infinito.
                  </p>
                </div>

                {prumoStatus === "success" ? (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col items-center py-10 text-center"
                  >
                    <div className="mb-8 h-16 w-16 rounded-full border border-[#A37037]/30 p-4">
                      <CheckCircle2 className="h-full w-full text-[#FAEDC3]" />
                    </div>
                    <p className="font-[family-name:var(--font-sans)] text-2xl font-light text-[#FAEDC3]">
                      Prontinho.
                    </p>
                    <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#EDDFD6]/80">
                      Sua aplicação está na fila, voltamos com o próximo passo em até [X] dias úteis.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPrumoModalOpen(false);
                        setPrumoStatus("idle");
                      }}
                      className="mt-10 text-[10px] font-light uppercase tracking-widest text-[#FAEDC3] underline underline-offset-8"
                    >
                      Fechar formulário
                    </button>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={async (e) => {
                      e.preventDefault();
                      setPrumoStatus("submitting");
                      try {
                        await new Promise((resolve) => setTimeout(resolve, 2000));
                        setPrumoStatus("success");
                      } catch (err) {
                        setPrumoStatus("error");
                      }
                    }}
                    className="space-y-6 sm:space-y-8"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label className="text-[10px] font-light uppercase tracking-[0.3em] text-[#FAEDC3]">
                          Nome e empresa
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Ex: Marina / Aumar"
                          value={prumoForm.nomeEmpresa}
                          onChange={(e) => setPrumoForm({ ...prumoForm, nomeEmpresa: e.target.value })}
                          className="w-full bg-transparent py-2 text-base text-[#FAEDC3] placeholder:text-[#EDDFD6]/30 outline-none sm:text-sm"
                        />
                        <WaveLine className="text-[#A37037]/60 py-0" />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-light uppercase tracking-[0.3em] text-[#FAEDC3]">
                          Site ou Instagram
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Cole o link, mesmo que o perfil esteja parado"
                          value={prumoForm.social}
                          onChange={(e) => setPrumoForm({ ...prumoForm, social: e.target.value })}
                          className="w-full bg-transparent py-2 text-base text-[#FAEDC3] placeholder:text-[#EDDFD6]/30 outline-none sm:text-sm"
                        />
                        <WaveLine className="text-[#A37037]/60 py-0" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-light uppercase tracking-[0.3em] text-[#FAEDC3]">
                        Porte da empresa
                      </label>
                      <select
                        required
                        value={prumoForm.porte}
                        onChange={(e) => setPrumoForm({ ...prumoForm, porte: e.target.value })}
                        className="w-full appearance-none bg-transparent py-2 text-base text-[#FAEDC3] outline-none sm:text-sm"
                      >
                        <option value="" disabled className="bg-[#7D3318]">Selecione o porte</option>
                        {PORTE_OPTIONS.map((opcao) => (
                          <option key={opcao} value={opcao} className="bg-[#7D3318]">
                            {opcao}
                          </option>
                        ))}
                      </select>
                      <WaveLine className="text-[#A37037]/60 py-0" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-light uppercase tracking-[0.3em] text-[#FAEDC3]">
                        O que vocês já tentaram em marketing até hoje
                      </label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Conte brevemente o que já tentaram..."
                        value={prumoForm.historico}
                        onChange={(e) => setPrumoForm({ ...prumoForm, historico: e.target.value })}
                        className="w-full resize-none bg-transparent py-2 text-base leading-relaxed text-[#FAEDC3] placeholder:text-[#EDDFD6]/30 outline-none sm:text-sm"
                      />
                      <WaveLine className="text-[#A37037]/60 py-0" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-[10px] font-light uppercase tracking-[0.3em] text-[#FAEDC3]">
                        Que sensação vocês querem que a marca deixe daqui a um ano
                      </label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Ex: Autoridade, clareza e profundidade"
                        value={prumoForm.sensacao}
                        onChange={(e) => setPrumoForm({ ...prumoForm, sensacao: e.target.value })}
                        className="w-full resize-none bg-transparent py-2 text-base leading-relaxed text-[#FAEDC3] placeholder:text-[#EDDFD6]/30 outline-none sm:text-sm"
                      />
                      <WaveLine className="text-[#A37037]/60 py-0" />
                    </div>

                    {prumoStatus === "error" && (
                      <p className="text-center text-xs text-red-400">
                        Algo não deu certo aqui do nosso lado. Tenta de novo, ou escreve direto pra diagnostico@aumar.com.
                      </p>
                    )}

                    <motion.button
                      type="submit"
                      disabled={prumoStatus === "submitting"}
                      whileHover={prumoStatus !== "submitting" ? { scale: 1.02 } : {}}
                      whileTap={prumoStatus !== "submitting" ? { scale: 0.98 } : {}}
                      className={`w-full rounded-sm bg-[#FAEDC3] py-5 text-[11px] font-light uppercase tracking-[0.25em] text-[#7D3318] transition-colors hover:bg-white ${
                        prumoStatus === "submitting" ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                    >
                      {prumoStatus === "submitting" ? "Enviando sua aplicação..." : "Solicitar minha vaga no diagnóstico"}
                    </motion.button>
                  </form>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL POLÍTICA DE PRIVACIDADE */}
      <AnimatePresence>
        {isPrivacyModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsPrivacyModalOpen(false)}
              className="absolute inset-0 bg-[#7D3318]/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-3xl overflow-hidden rounded-3xl border border-[#A37037]/30 bg-[#EDDFD6] shadow-2xl text-[#4A2213]"
            >
              <div className="max-h-[85vh] overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
                <button
                  type="button"
                  onClick={() => setIsPrivacyModalOpen(false)}
                  className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-full border border-[#D3B9A8] text-[#7D3318] transition-colors hover:bg-[#D3B9A8]/30"
                >
                  <X className="h-5 w-5" />
                </button>

                <div className="mb-6">
                  <p className="mb-2 text-[10px] font-light uppercase tracking-[0.35em] text-[#A37037]">
                    Documento Legal
                  </p>
                  <h2 className="font-[family-name:var(--font-sans)] font-light text-2xl text-[#7D3318] sm:text-3xl">
                    Política de Privacidade — Aumar
                  </h2>
                  <p className="mt-1 text-xs italic text-[#7A6A5E]">
                    Rascunho pra revisão jurídica. Não é aconselhamento legal — precisa passar por um advogado antes de ir pro site.
                  </p>
                </div>

                <div className="space-y-6 text-sm text-[#7A6A5E] leading-relaxed">
                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Quem somos</h3>
                    <p>
                      Esta política se aplica ao site aumar.com.br, da Aumar [razão social, CNPJ — preencher]. Somos responsáveis pelos dados pessoais tratados aqui, conforme a LGPD (Lei 13.709/2018).
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">O que coletamos</h3>
                    <ul className="list-disc pl-5 space-y-1">
                      <li><strong>No formulário de contato:</strong> nome, e-mail e mensagem.</li>
                      <li><strong>No formulário do Prumo:</strong> nome e empresa, site ou Instagram, porte da empresa, o que já tentaram em marketing, e a sensação que querem que a marca deixe em um ano.</li>
                      <li><strong>No WhatsApp:</strong> tratamos os dados dessa conversa (telefone, nome, mensagens).</li>
                    </ul>
                    <p className="mt-2 text-xs italic">
                      Não pedimos, e pedimos que você não envie, dados sensíveis (saúde, religião, orientação sexual, política) nesses formulários.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Para que usamos</h3>
                    <p>
                      Pra responder seu contato, avaliar sua aplicação ao Prumo, e dar continuidade a uma proposta comercial. Não vendemos nem compartilhamos seus dados com terceiros pra fins de marketing de outras empresas.
                    </p>
                    <p className="mt-1">
                      Compartilhamos dados só com prestadores que nos ajudam a operar o site e o atendimento (preencher: quais ferramentas — formulário, e-mail, CRM, hospedagem), sempre limitado ao necessário.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Por quanto tempo guardamos</h3>
                    <p>
                      Pelo tempo necessário pra cumprir a finalidade acima, ou o prazo exigido por lei, o que for maior. Depois, eliminamos ou anonimizamos.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Seus direitos</h3>
                    <p>
                      A qualquer momento, você pode pedir: confirmação de que tratamos seus dados, acesso a eles, correção, eliminação, portabilidade, ou revogar seu consentimento. Basta escrever pra [e-mail do encarregado — preencher].
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Cookies</h3>
                    <p>
                      (Preencher: se o site usa cookie de rastreamento/analytics, dizer qual e pra quê. Se não usar, trocar por: "Este site não utiliza cookies de rastreamento.")
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Segurança</h3>
                    <p>
                      Adotamos medidas técnicas e organizacionais razoáveis pra proteger seus dados. Em caso de incidente, agimos conforme exige a LGPD.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Mudanças nesta política</h3>
                    <p>
                      Podemos atualizar este texto de tempos em tempos. A data no topo desta página sempre mostra a versão mais recente.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-light text-[#7D3318] text-base mb-1">Contato</h3>
                    <p>
                      Dúvidas sobre seus dados ou esta política: [e-mail do encarregado — preencher].
                    </p>
                  </div>

                  <div className="rounded-lg border border-[#A37037]/30 bg-white/50 p-4 text-xs text-[#7D3318]">
                    <strong>Nota pra revisão do advogado:</strong><br />
                    Falta preencher: razão social e CNPJ, nome e e-mail do encarregado de dados (DPO, obrigatório), lista real de ferramentas terceiras usadas, se o site usa cookies, e o prazo de retenção, se já houver um definido internamente.
                  </div>
                </div>

                <div className="mt-8 text-center">
                  <button
                    type="button"
                    onClick={() => setIsPrivacyModalOpen(false)}
                    className="rounded-sm bg-[#7D3318] px-8 py-3 text-[11px] font-light uppercase tracking-[0.2em] text-[#FAEDC3] hover:bg-[#4A2213] transition-colors"
                  >
                    Fechar Política
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ItemPrumo({ onOpenModal }: { onOpenModal: () => void }) {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-8 sm:py-10"
    >
      <button
        type="button"
        onClick={() => setIsExpanded((v) => !v)}
        className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-5 text-left sm:gap-8"
        aria-expanded={isExpanded}
      >
        <span className="font-[family-name:var(--font-sans)] font-light text-3xl leading-none text-[#7D3318] sm:text-4xl">
          01
        </span>

        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h3 className="text-[13px] font-light uppercase tracking-[0.2em] text-[#4A2213] sm:text-sm">
              Prumo
            </h3>
            <span className="rounded-sm bg-[#FAEDC3] px-2 py-0.5 text-[9px] font-light uppercase tracking-widest text-[#7D3318]">
              Porta de entrada
            </span>
          </div>
          <p className="max-w-xl text-[15px] font-light leading-[1.7] text-[#7A6A5E]">
            Marca não se mede? A gente discorda. Medimos a coerência da sua marca em cada ponto de contato e devolvemos um número: de dispersa a inesquecível.
          </p>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#7A6A5E]">
                  O nome vem do instrumento que os marinheiros usavam pra medir a profundidade antes de qualquer tecnologia. Aqui, mede o quão fundo a sua marca está realmente construída. Cada ponto de contato passa por uma leitura própria, desenvolvida pela Aumar ao longo de anos de prática. O resultado vira o Prumo da sua marca, de 0 a 10, acompanhado a cada trimestre.
                  <br /><br />
                  <strong className="text-[#7D3318]">Diagnóstico completo sob aplicação, com vagas limitadas por trimestre.</strong>
                </p>

                <div className="mt-6">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenModal();
                    }}
                    className="inline-flex items-center gap-2 text-[11px] font-light uppercase tracking-[0.2em] text-[#7D3318] underline decoration-[#7D3318]/40 underline-offset-4 hover:decoration-[#7D3318]"
                  >
                    Quero saber onde minha marca vaza →
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="mt-1 shrink-0 text-[11px] font-light uppercase tracking-[0.18em] text-[#7D3318] whitespace-nowrap">
          {isExpanded ? "fechar" : "saber mais"}
        </span>
      </button>
    </motion.article>
  );
}

function ItemProjetoExperiencia() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-8 sm:py-10"
    >
      <WaveLine className="mb-6 opacity-60" />
      <button
        type="button"
        onClick={() => setIsExpanded((v) => !v)}
        className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-5 text-left sm:gap-8"
        aria-expanded={isExpanded}
      >
        <span className="font-[family-name:var(--font-sans)] font-light text-3xl leading-none text-[#7D3318] sm:text-4xl">
          02
        </span>

        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h3 className="text-[13px] font-light uppercase tracking-[0.2em] text-[#4A2213] sm:text-sm">
              Projeto de Experiência
            </h3>
          </div>
          <p className="max-w-xl text-[15px] font-light leading-[1.7] text-[#7A6A5E]">
            Desenhamos eventos, estandes e ativações onde sua marca se prova de verdade, na frente de quem importa.
          </p>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#7A6A5E]">
                  Eventos corporativos, stands, eventos políticos, endomarketing, ativações. Cada projeto segue um roteiro de experiência do início ao fim, pra sua marca ficar na memória de quem viveu ela. Já projetamos para Itron, Accell, GFE do Brasil, Gflex da Bélgica, Dojo Fight, CP Placas, Construtora Sega, Grupo Pura, Refrigerantes Esportivo, Helukabel, Ecobulk, Esplanada Móveis, Centro de Tradições Nordestinas, PRD e Podemos 20, entre outras.
                </p>

                {/* GALERIA DE PROJETOS REAIS */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <img
                    src="/image-2.png"
                    alt="Projeto de Experiência Aumar"
                    className="h-40 w-full object-cover rounded-lg shadow-sm"
                  />
                  <img
                    src="/image-3.png"
                    alt="Projeto de Experiência Aumar"
                    className="h-40 w-full object-cover rounded-lg shadow-sm"
                  />
                  <img
                    src="/image-4.png"
                    alt="Projeto de Experiência Aumar"
                    className="h-40 w-full object-cover rounded-lg shadow-sm"
                  />
                </div>

                <div className="mt-6">
                  <a
                    href="#contato"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-[11px] font-light uppercase tracking-[0.2em] text-[#7D3318] underline decoration-[#7D3318]/40 underline-offset-4 hover:decoration-[#7D3318]"
                  >
                    Quero uma experiência assim →
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="mt-1 shrink-0 text-[11px] font-light uppercase tracking-[0.18em] text-[#7D3318] whitespace-nowrap">
          {isExpanded ? "fechar" : "saber mais"}
        </span>
      </button>
    </motion.article>
  );
}

function ItemProjetoEstrategia() {
  const [isExpanded, setIsExpanded] = useState(false);
  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="py-8 sm:py-10"
    >
      <WaveLine className="mb-6 opacity-60" />
      <button
        type="button"
        onClick={() => setIsExpanded((v) => !v)}
        className="grid w-full grid-cols-[auto_1fr_auto] items-start gap-5 text-left sm:gap-8"
        aria-expanded={isExpanded}
      >
        <span className="font-[family-name:var(--font-sans)] font-light text-3xl leading-none text-[#7D3318] sm:text-4xl">
          03
        </span>

        <div>
          <div className="mb-2 flex flex-wrap items-center gap-3">
            <h3 className="text-[13px] font-light uppercase tracking-[0.2em] text-[#4A2213] sm:text-sm">
              Projeto de Estratégia
            </h3>
          </div>
          <p className="max-w-xl text-[15px] font-light leading-[1.7] text-[#7A6A5E]">
            Antes da cor e do slogan, existe uma pergunta: por que essa marca merece existir? Respondemos isso primeiro.
          </p>

          <AnimatePresence>
            {isExpanded && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#7A6A5E]">
                  Cruzamos essência, propósito e leitura real do seu público até virar decisão de marca, com motivo por trás de cada escolha, não só gosto pessoal.
                </p>

                {/* GALERIA DE PROJETOS REAIS */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <img
                    src="/image-5.png"
                    alt="Projeto de Estratégia Aumar"
                    className="h-40 w-full object-cover rounded-lg shadow-sm"
                  />
                  <img
                    src="/image-6.png"
                    alt="Projeto de Estratégia Aumar"
                    className="h-40 w-full object-cover rounded-lg shadow-sm"
                  />
                  <img
                    src="/image-7.png"
                    alt="Projeto de Estratégia Aumar"
                    className="h-40 w-full object-cover rounded-lg shadow-sm"
                  />
                </div>

                <div className="mt-6">
                  <a
                    href="#contato"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-2 text-[11px] font-light uppercase tracking-[0.2em] text-[#7D3318] underline decoration-[#7D3318]/40 underline-offset-4 hover:decoration-[#7D3318]"
                  >
                    Quero revelar minha essência →
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <span className="mt-1 shrink-0 text-[11px] font-light uppercase tracking-[0.18em] text-[#7D3318] whitespace-nowrap">
          {isExpanded ? "fechar" : "saber mais"}
        </span>
      </button>
    </motion.article>
  );
}

export default Index;
