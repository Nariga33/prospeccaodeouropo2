import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Filter,
  Handshake,
  LayoutDashboard,
  Mic,
  PhoneCall,
  Plus,
  X,
} from "lucide-react";
import { Nav } from "@/components/po2/Nav";
import { Footer } from "@/components/po2/Footer";
import { Arcs } from "@/components/po2/Arcs";
import { ClientesMarquee } from "@/components/po2/ClientesMarquee";
import { Halo, Reveal } from "@/components/po2/Reveal";
import { PO2_WHATSAPP_URL } from "@/lib/contact";

const GRADIENTE =
  "bg-gradient-to-r from-[#D8FF36] via-[#3EE6A0] to-[#22C5E6] bg-clip-text text-transparent";

const TITULO = "Assessoria Comercial B2B: Lista, Pitch e Prospecção | PO2";
const DESCRICAO =
  "Assessoria comercial B2B da PO2: montagem de lista, refinamento de pitch, prospecção, qualificação e fechamento. Estruture seu comercial com quem executa.";
const URL = "https://pulsepo2.com/assessoria-comercial";

function track(onde: string) {
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "assessoria_cta", {
      page: "assessoria-comercial",
      onde,
    });
  } catch {
    /* sem analytics */
  }
}

/* ------------------------------------------------------------------ */

const VAZAMENTOS = [
  { t: "Lista sem critério", d: "Sem ICP e persona, o time fala com quem nunca vai comprar." },
  { t: "Pitch que não prende", d: "A abordagem fala do produto e não da dor. O decisor desliga no primeiro minuto." },
  { t: "Lead que esfria", d: "Sem cadência, o contato some depois da primeira tentativa." },
  { t: "Reunião com quem não decide", d: "Sem qualificação, o closer perde a agenda com quem não tem poder nem verba." },
];

const ECOSSISTEMA = [
  {
    icon: ClipboardList,
    t: "Montagem de lista",
    d: "ICP, persona e lista segmentada e validada, com os contatos dos decisores certos.",
  },
  {
    icon: Mic,
    t: "Refinamento de pitch",
    d: "Abordagem, script e quebra de objeções testados até o decisor querer a próxima conversa.",
  },
  {
    icon: PhoneCall,
    t: "Prospecção",
    d: "Cadência multicanal todos os dias: ligação, WhatsApp, e-mail e LinkedIn.",
  },
  {
    icon: Filter,
    t: "Qualificação",
    d: "Critérios claros de dor, verba, prazo e decisor antes de qualquer reunião.",
  },
  {
    icon: Handshake,
    t: "Fechamento",
    d: "Reunião de diagnóstico, proposta com valor defendido e follow-up até a decisão.",
  },
  {
    icon: LayoutDashboard,
    t: "Estruturação e Pulse",
    d: "Rotina, metas e indicadores no Pulse, o CRM da PO2, para o comercial respirar sozinho.",
  },
];

const ANTES = ["Clientes só por indicação", "Lista e pitch no improviso", "Follow-up quando dá tempo", "Meta definida no feeling"];
const DEPOIS = ["Prospecção ativa todos os dias", "Lista validada e pitch testado", "Cadência com prazos", "Indicadores no CRM"];

const PASSOS = [
  { t: "Conversa com o time", d: "Entendemos a operação e mostramos onde falta oxigênio e onde falta pulso." },
  { t: "Plano de assessoria", d: "Você recebe o que vamos estruturar ou executar, com prazos e indicadores." },
  { t: "Operação respirando", d: "Lista montada, pitch refinado, cadência ligada e números acompanhados com você." },
];

export const FAQ_ASSESSORIA = [
  {
    q: "O que é a assessoria comercial da PO2?",
    a: "É a estruturação e o acompanhamento da operação comercial B2B de ponta a ponta: montagem de lista, refinamento de pitch, prospecção, qualificação e fechamento, com rotina, metas e indicadores. A PO2 entra na operação junto com o time, ou executa a prospecção para empresas que ainda não têm time.",
  },
  {
    q: "Assessoria comercial é a mesma coisa que consultoria comercial?",
    a: "Não. A consultoria costuma diagnosticar e entregar um plano. A assessoria comercial, que é o que a PO2 faz, coloca o plano para rodar: monta a lista, refina o pitch, liga a cadência e acompanha os números no dia a dia.",
  },
  {
    q: "Como montar uma lista de prospecção B2B?",
    a: "Comece pelo ICP (o perfil da empresa que mais compra e mais fica) e pela persona (quem decide dentro dela). Depois segmente por setor, porte e região, encontre os decisores, valide os contatos e priorize pelo potencial. Lista boa é lista que o time consegue trabalhar todos os dias.",
  },
  {
    q: "Como criar um pitch de vendas que funciona?",
    a: "Abra pela dor do cliente, não pelo produto. Em poucos segundos, mostre que entende o problema, traga uma pergunta que faça o decisor pensar e termine com um próximo passo claro. Depois teste: grave, ouça, ajuste as objeções que mais aparecem e repita.",
  },
  {
    q: "Como estruturar uma área comercial do zero?",
    a: "Defina ICP e persona, monte a lista, crie o pitch e a cadência, separe os papéis (quem prospecta, quem qualifica e quem fecha) e acompanhe poucos indicadores todo dia: atividades, reuniões agendadas e realizadas, propostas e fechamentos.",
  },
  {
    q: "Preciso ter um time comercial para contratar a PO2?",
    a: "Não. Para quem ainda não tem time, a PO2 executa a prospecção. Para quem já tem, estrutura o processo e treina o time.",
  },
];

/* ------------------------------------------------------------------ */

export const Route = createFileRoute("/assessoria-comercial")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      {
        name: "keywords",
        content:
          "assessoria comercial, assessoria comercial B2B, assessoria de vendas, consultoria comercial, montagem de lista de prospecção, como montar lista de prospecção, pitch de vendas, como criar pitch de vendas, estruturar área comercial, prospecção B2B, qualificação de leads, Porto Alegre",
      },
      { property: "og:title", content: "Assessoria Comercial B2B | PO2" },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Assessoria comercial B2B",
          alternateName: ["Assessoria comercial", "Assessoria de vendas B2B"],
          serviceType: "Assessoria comercial",
          description:
            "Ecossistema comercial B2B: montagem de lista, refinamento de pitch, prospecção, qualificação, fechamento e estruturação com o CRM Pulse.",
          areaServed: { "@type": "Country", name: "Brasil" },
          url: URL,
          provider: {
            "@type": "ProfessionalService",
            name: "PO2 - Oxigênio Comercial",
            url: "https://pulsepo2.com/",
            address: { "@type": "PostalAddress", addressLocality: "Porto Alegre", addressRegion: "RS", addressCountry: "BR" },
          },
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Ecossistema PO2",
            itemListElement: ECOSSISTEMA.map((e) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: e.t } })),
          },
        },
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_ASSESSORIA.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: AssessoriaPage,
});

function Cta({ onde }: { onde: string }) {
  return (
    <a
      href={PO2_WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track(onde)}
      className="inline-flex items-center gap-6 rounded-xl bg-gold px-7 py-4 text-sm font-medium text-gold-foreground transition-all hover:shadow-[0_0_40px_rgba(216,255,54,0.35)]"
    >
      Falar com o time <ArrowRight className="size-4" />
    </a>
  );
}

function Rotulo({ children }: { children: string }) {
  return <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{children}</p>;
}

function AssessoriaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        {/* TOPO */}
        <section className="relative overflow-hidden border-b border-white/5 bg-[#05090B]">
          <Arcs className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" />
          <div className="relative mx-auto max-w-[1450px] px-6 pb-16 pt-20 md:pb-20 md:pt-28">
            <div className="max-w-3xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-muted-foreground md:text-xs">
                Assessoria comercial B2B
              </p>
              <h1 className="mt-8 text-balance font-display text-4xl font-normal leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
                Seu comercial está respirando <span className={GRADIENTE}>por aparelhos</span>?
              </h1>
              <p className="mt-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
                A PO2 é o ecossistema que devolve oxigênio e pulso ao seu comercial: da montagem de lista ao fechamento,
                passando pelo pitch, pela prospecção e pela qualificação.
              </p>
              <div className="mt-10">
                <Cta onde="topo" />
              </div>
            </div>
            <div className="mt-14">
              <ClientesMarquee />
            </div>
          </div>
        </section>

        {/* ONDE A VENDA ESCAPA */}
        <section className="border-t border-white/5">
          <div className="mx-auto max-w-[1450px] px-6 py-20 md:py-24">
            <Reveal className="max-w-3xl">
              <Rotulo>Onde a venda escapa</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Sem oxigênio, a venda morre <span className={GRADIENTE}>antes da reunião</span>
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {VAZAMENTOS.map((v, i) => (
                <Reveal key={v.t} delay={i * 70}>
                  <article className="h-full rounded-2xl border border-white/10 bg-card/60 p-6">
                    <span className="font-display text-sm text-gold">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-lg">{v.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.d}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ECOSSISTEMA */}
        <section id="ecossistema" className="relative overflow-hidden border-t border-white/5 bg-[#05090B]">
          <Halo />
          <div className="relative mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Rotulo>O ecossistema PO2</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Não é só prospectar. É fazer o comercial <span className={GRADIENTE}>respirar inteiro</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {ECOSSISTEMA.map((e, i) => (
                <Reveal key={e.t} delay={(i % 3) * 80}>
                  <article className="group flex h-full gap-5 rounded-2xl border border-white/10 bg-[#0B0D0E] p-6 transition-colors hover:border-gold/40">
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-gold/40 transition-colors group-hover:bg-gold/10">
                      <e.icon className="size-5 text-gold" strokeWidth={1.5} />
                    </span>
                    <div>
                      <h3 className="font-display text-xl">{e.t}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{e.d}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-center text-sm text-muted-foreground">
              Conheça o{" "}
              <Link to="/pulse" className="text-gold hover:underline">
                Pulse
              </Link>{" "}
              e as{" "}
              <Link to="/solucoes" className="text-gold hover:underline">
                soluções
              </Link>{" "}
              da PO2.
            </p>
          </div>
        </section>

        {/* ANTES x DEPOIS */}
        <section className="border-t border-white/5">
          <div className="mx-auto grid max-w-5xl gap-4 px-6 py-20 md:grid-cols-2 md:py-24">
            <Reveal className="rounded-3xl border border-white/10 bg-card/60 p-8">
              <p className="font-display text-2xl">Nos aparelhos</p>
              <ul className="mt-6 space-y-3.5">
                {ANTES.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-muted-foreground">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-400/10">
                      <X className="size-3 text-red-400/80" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={120} className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/[0.09] via-gold/[0.03] to-transparent p-8">
              <p className={`font-display text-2xl ${GRADIENTE}`}>Com a PO2</p>
              <ul className="mt-6 space-y-3.5">
                {DEPOIS.map((t) => (
                  <li key={t} className="flex items-start gap-3 text-foreground/90">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-gold/15">
                      <Check className="size-3 text-gold" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </section>

        {/* PRÓXIMO PASSO */}
        <section className="border-t border-white/5 bg-[#0B0D0E]">
          <div className="mx-auto max-w-[1450px] px-6 py-20 md:py-24">
            <Reveal className="max-w-3xl">
              <Rotulo>Como começa</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Do primeiro contato ao <span className={GRADIENTE}>primeiro pulso</span>
              </h2>
            </Reveal>
            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {PASSOS.map((p, i) => (
                <li key={p.t}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="h-full rounded-2xl border border-white/10 bg-[#05090B] p-7">
                      <span className="font-display text-4xl text-white/15">0{i + 1}</span>
                      <h3 className="mt-3 font-display text-xl">{p.t}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
            <div className="mt-10">
              <Cta onde="passos" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="perguntas" className="border-t border-white/5">
          <div className="mx-auto max-w-4xl px-6 py-20 md:py-24">
            <Rotulo>Perguntas frequentes</Rotulo>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight md:text-5xl">
              Lista, pitch e <span className={GRADIENTE}>estrutura comercial</span>
            </h2>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {FAQ_ASSESSORIA.map((f, i) => (
                <details key={f.q} className="group py-5" open={i === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-display text-lg md:text-xl [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <Plus className="size-5 shrink-0 text-gold transition-transform duration-300 group-open:rotate-45" />
                  </summary>
                  <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="relative overflow-hidden border-t border-white/5 bg-[#05090B]">
          <Halo />
          <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-28">
            <h2 className="text-balance font-display text-3xl font-normal leading-[1.15] md:text-6xl">
              Pronto para <span className={GRADIENTE}>respirar</span>?
            </h2>
            <div className="mt-10">
              <Cta onde="final" />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
