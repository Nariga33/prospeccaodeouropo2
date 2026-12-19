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
      <Arcs className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" />
      <div className="relative mx-auto max-w-[1450px] px-6 pb-20 pt-24 md:pt-32">
        <div className="text-[11px] font-medium uppercase tracking-[0.35em] text-muted-foreground md:text-xs">
          Prospecção que gera receita
        </div>
        <h1 className="mt-8 max-w-3xl font-display text-4xl font-normal leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
          PO2 é a nova <br className="hidden md:block" />forma de fazer{" "}
          <span className="bg-gradient-to-r from-[#D8FF36] via-[#3EE6A0] to-[#22C5E6] bg-clip-text text-transparent">
            vendas
          </span>
        </h1>
        <p className="mt-8 max-w-xl text-pretty text-lg text-muted-foreground md:text-xl">
          Estruturamos e aceleramos áreas comerciais com processos, tecnologia e mentoria para
          gerar mais oportunidades e resultados consistentes.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href={PO2_WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-6 rounded-xl bg-gold px-7 py-4 text-sm font-medium text-gold-foreground transition-all hover:shadow-[0_0_40px_rgba(216,255,54,0.35)]"
          >
            Falar com o time <ArrowRight className="size-4" />
          </a>
          <a
            href="/solucoes"
            className="inline-flex items-center gap-6 rounded-xl border border-white/20 px-7 py-4 text-sm font-medium text-foreground transition-colors hover:border-gold hover:text-gold"
          >
            Conheça as soluções <ArrowRight className="size-4" />
          </a>
        </div>
      </div>
      <ClientesMarquee />
    </section>
  );
}
