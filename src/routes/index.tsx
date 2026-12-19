import { PO2_WHATSAPP_URL } from "@/lib/contact";
import { Arcs } from "@/components/po2/Arcs";
import { ClientesMarquee } from "@/components/po2/ClientesMarquee";
import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/po2/Nav";
import { Footer } from "@/components/po2/Footer";
import { ArrowRight } from "lucide-react";
import { RaioXHome } from "@/components/po2/RaioX";
import { CtaFinal, CtaOxigenio, ComoHome, PraQuemHome, QuemVendeHome, SolucaoHome } from "@/components/po2/Jornada";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "PO2: Assessoria e Desenvolvimento Comercial B2B | Porto Alegre" },
      {
        name: "description",
        content:
          "Assessoria comercial B2B para estruturar e desenvolver seu comercial: montagem de lista, pitch, processo, time e indicadores. Fale com o time da PO2.",
      },
      {
        name: "keywords",
        content:
          "assessoria comercial, assessoria comercial B2B, desenvolvimento comercial, estruturação comercial, estruturar área comercial, montagem de lista de prospecção, como montar lista de prospecção, pitch de vendas, como criar pitch de vendas, processo comercial, playbook de vendas, treinamento de vendas, mentoria comercial, prospecção B2B, BDR, SDR, closer",
      },
      { property: "og:title", content: "PO2: Assessoria e Desenvolvimento Comercial B2B | Porto Alegre" },
      { property: "og:description", content: "Assessoria comercial B2B para estruturar e desenvolver seu comercial: montagem de lista, pitch, processo, time e indicadores. Fale com o time da PO2." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://pulsepo2.com/" },
    ],
    links: [{ rel: "canonical", href: "https://pulsepo2.com/" }],
  }),
  component: LandingPage,
});

function LandingPage() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-gold selection:text-gold-foreground">
      <Nav />
      <main>
        <Hero />
        <SolucaoHome />
        <PraQuemHome />
        <CtaOxigenio />
        <ComoHome />
        <QuemVendeHome />
        <RaioXHome />
        <CtaFinal />
      </main>
      <Footer />
    </div>
  );
}

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-white/5 bg-[#05090B]">
      <style>{`
        @keyframes po2-hero-ecg { from { stroke-dashoffset: 2400; } to { stroke-dashoffset: 0; } }
        @keyframes po2-hero-dot { 0%,100% { box-shadow: 0 0 0 0 rgba(216,255,54,.55); } 60% { box-shadow: 0 0 0 7px rgba(216,255,54,0); } }
        @keyframes po2-hero-glow { 0%,100% { opacity: .55; } 50% { opacity: .9; } }
        .po2-hero-ecg { stroke-dasharray: 260 2140; animation: po2-hero-ecg 4.2s linear infinite; }
        .po2-hero-dot { animation: po2-hero-dot 1.6s ease-out infinite; }
        .po2-hero-glow { animation: po2-hero-glow 5s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .po2-hero-ecg, .po2-hero-dot, .po2-hero-glow { animation: none !important; } }
      `}</style>
      {/* grade sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35] [mask-image:radial-gradient(ellipse_70%_60%_at_30%_40%,#000_30%,transparent_80%)]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      {/* brilho de oxigênio atrás do título */}
      <div aria-hidden="true" className="po2-hero-glow pointer-events-none absolute -left-40 top-10 h-[620px] w-[900px] rounded-full bg-[radial-gradient(closest-side,rgba(21,94,117,0.55),transparent)] blur-2xl" />
      <div aria-hidden="true" className="po2-hero-glow pointer-events-none absolute left-[38%] top-[34%] h-[260px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(216,255,54,0.16),transparent)] blur-2xl" />
      <Arcs className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" />
      {/* linha de pulso */}
      <svg aria-hidden="true" viewBox="0 0 1600 120" preserveAspectRatio="none" className="pointer-events-none absolute right-0 top-[42%] hidden h-28 w-[56%] md:block">
        <defs>
          <linearGradient id="po2-hero-ecg-g" x1="0" x2="1">
            <stop offset="0" stopColor="#D8FF36" />
            <stop offset="0.5" stopColor="#3EE6A0" />
            <stop offset="1" stopColor="#22C5E6" />
          </linearGradient>
        </defs>
        <path d="M0 60 H380 L405 60 L420 20 L438 104 L456 8 L474 84 L488 60 H1000 L1020 60 L1034 30 L1050 96 L1066 18 L1082 76 L1094 60 H1600" stroke="rgba(255,255,255,0.06)" strokeWidth="1.5" fill="none" />
        <path className="po2-hero-ecg" d="M0 60 H380 L405 60 L420 20 L438 104 L456 8 L474 84 L488 60 H1000 L1020 60 L1034 30 L1050 96 L1066 18 L1082 76 L1094 60 H1600" stroke="url(#po2-hero-ecg-g)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" style={{ filter: "drop-shadow(0 0 6px rgba(216,255,54,0.7))" }} />
      </svg>
      <div className="relative mx-auto max-w-[1450px] px-6 pb-20 pt-24 md:pt-32">
        <div className="inline-flex items-center gap-3 rounded-full border border-gold/30 bg-gold/[0.06] px-4 py-2 text-[11px] font-medium uppercase tracking-[0.3em] text-gold backdrop-blur md:text-xs">
          <span className="po2-hero-dot size-2 rounded-full bg-gold" />
          Prospecção que gera receita
        </div>
        <h1 className="mt-8 max-w-4xl font-display text-[2.75rem] font-medium leading-[1.02] tracking-[-0.035em] text-white md:text-7xl lg:text-[6rem]">
          PO2 é a nova <br className="hidden md:block" />forma de fazer{" "}
          <span className="relative inline-block bg-gradient-to-r from-[#D8FF36] via-[#3EE6A0] to-[#22C5E6] bg-clip-text font-semibold text-transparent [filter:drop-shadow(0_0_28px_rgba(62,230,160,0.35))]">
            vendas
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-pretty text-lg text-white/75 md:text-xl">
          Estruturamos e aceleramos áreas comerciais com processos, tecnologia e mentoria para
          gerar mais oportunidades e resultados consistentes.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={PO2_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-6 rounded-xl bg-gold px-8 py-[1.125rem] text-base font-semibold text-gold-foreground shadow-[0_0_32px_rgba(216,255,54,0.28)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_56px_rgba(216,255,54,0.5)]"
          >
            Falar com o time <ArrowRight className="size-4" />
          </a>
          <a
            href="/solucoes"
            className="inline-flex items-center gap-6 rounded-xl border border-white/25 bg-white/[0.03] px-8 py-[1.125rem] text-base font-medium text-foreground backdrop-blur transition-colors hover:border-gold hover:text-gold"
          >
            Conheça as soluções <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
      <ClientesMarquee />
    </section>
  );
}
