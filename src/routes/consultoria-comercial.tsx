import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ClipboardList,
  Filter,
  Handshake,
  PhoneCall,
  Plus,
  X,
} from "lucide-react";
import { Nav } from "@/components/po2/Nav";
import { Footer } from "@/components/po2/Footer";
import { Arcs } from "@/components/po2/Arcs";
import { ClientesMarquee } from "@/components/po2/ClientesMarquee";
import { Halo, Reveal } from "@/components/po2/Reveal";
import { PO2_WHATSAPP_NUMBER } from "@/lib/contact";

const GRADIENTE =
  "bg-gradient-to-r from-[#D8FF36] via-[#3EE6A0] to-[#22C5E6] bg-clip-text text-transparent";

const TITULO = "Consultoria e Assessoria Comercial B2B | PO2 Porto Alegre";
const DESCRICAO =
  "Consultoria comercial e assessoria comercial B2B da PO2: montagem de lista, qualificação, prospecção e fechamento com método. Peça seu diagnóstico gratuito.";
const URL = "https://pulsepo2.com/consultoria-comercial";

function zap(texto: string) {
  return `https://wa.me/${PO2_WHATSAPP_NUMBER}?text=${encodeURIComponent(texto)}`;
}
const ZAP_DIAGNOSTICO = zap("Olá! Vim pela página de consultoria comercial da PO2 e quero o diagnóstico gratuito.");

function track(name: string, extra: Record<string, unknown> = {}) {
  try {
    (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", name, { page: "consultoria-comercial", ...extra });
  } catch {
    /* sem analytics */
  }
}

/* ------------------------------------------------------------------ */
/* Conteúdo                                                            */
/* ------------------------------------------------------------------ */

const VAZAMENTOS = [
  { t: "Lista sem critério", d: "O time liga para quem aparece. Sem ICP e persona, o esforço vai para quem nunca vai comprar.", fala: "“A gente prospecta, mas parece que fala com as empresas erradas.”" },
  { t: "Dependência de indicação", d: "Quando a indicação para, o faturamento para junto. A operação respira por aparelhos.", fala: "“Esse mês ninguém indicou ninguém.”" },
  { t: "Lead que esfria sem retorno", d: "Sem cadência, o lead some depois do primeiro contato e ninguém volta a falar com ele.", fala: "“Mandei mensagem uma vez e ele nunca respondeu.”" },
  { t: "Reunião com quem não decide", d: "Sem qualificação, o closer gasta a agenda com quem não tem dor, verba nem poder de decisão.", fala: "“Fiz a apresentação e ele disse que ia levar para o chefe.”" },
  { t: "Proposta sem resposta", d: "A proposta sai, o silêncio volta e o negócio fica parado no funil sem próximo passo.", fala: "“Mandei a proposta e estou esperando até hoje.”" },
  { t: "Desconto para fechar", d: "Sem valor bem defendido, o preço vira a única alavanca e a margem vai embora.", fala: "“Fechei, mas dei 20% para não perder.”" },
];

const CENARIOS = [
  {
    letra: "A",
    t: "Tem pulso, falta oxigênio",
    d: "O time trabalha e tem ritmo, mas a lista é fraca e o volume de oportunidades não sustenta a meta.",
    c: "O gargalo está na montagem de lista e no ICP.",
  },
  {
    letra: "B",
    t: "Tem oxigênio, falta pulso",
    d: "Os leads chegam, mas não existe cadência nem qualificação. As oportunidades morrem no meio do caminho.",
    c: "O gargalo está na prospecção e na qualificação.",
  },
  {
    letra: "C",
    t: "Vende, mas sem previsibilidade",
    d: "Tem mês bom e mês ruim. As reuniões acontecem, mas o fechamento depende de quem está no dia.",
    c: "O gargalo está no processo de fechamento e na gestão.",
  },
];

const IMPROVISO = [
  "Clientes só por indicação",
  "Lista montada no improviso",
  "Cada vendedor aborda do seu jeito",
  "Follow-up quando dá tempo",
  "Reunião com quem não decide",
  "Meta definida no feeling",
];
const METODO = [
  "Prospecção ativa todos os dias",
  "ICP, persona e lista validada",
  "Script e abordagem testados",
  "Cadência multicanal com prazos",
  "Qualificação antes da reunião",
  "Indicadores acompanhados no CRM",
];

const PUBLICO = [
  { t: "Empresas B2B que querem crescer", d: "Já vendem, mas querem sair da dependência de indicação e criar um canal ativo de oportunidades." },
  { t: "Times comerciais sem processo", d: "Têm vendedores, mas cada um trabalha de um jeito e ninguém sabe onde o funil trava." },
  { t: "Gestores e donos que vendem sozinhos", d: "Precisam montar a primeira operação de prospecção com método, sem contratar no escuro." },
];

const ETAPAS = [
  {
    n: "01",
    icon: ClipboardList,
    t: "Montagem de lista",
    sub: "O oxigênio da operação",
    itens: ["Definição de ICP e persona", "Lista segmentada e validada", "Contatos de decisores", "Priorização por potencial"],
  },
  {
    n: "02",
    icon: Filter,
    t: "Qualificação",
    sub: "Só passa quem tem pulso",
    itens: ["Critérios claros de qualificação", "Dor, verba, prazo e decisor", "Registro de tudo no CRM", "Handoff sem perder contexto"],
  },
  {
    n: "03",
    icon: PhoneCall,
    t: "Prospecção",
    sub: "Ritmo todos os dias",
    itens: ["Cadência multicanal: ligação, WhatsApp, e-mail e LinkedIn", "Scripts e quebra de objeções", "Metas diárias de atividade", "Reuniões com decisores corretos"],
  },
  {
    n: "04",
    icon: Handshake,
    t: "Fechamento",
    sub: "Do diagnóstico ao contrato",
    itens: ["Reunião de diagnóstico estruturada", "Proposta com valor bem defendido", "Negociação sem desconto no desespero", "Follow-up até a decisão"],
  },
];

const PASSOS = [
  { t: "Diagnóstico gratuito", d: "Uma conversa para entender a operação e mostrar onde falta oxigênio e onde falta pulso.", quem: "Você decide" },
  { t: "Plano comercial", d: "Você recebe a proposta com o que vamos estruturar ou executar, prazos e indicadores.", quem: "Você decide" },
  { t: "Aprovação", d: "Com o plano aprovado, alinhamos a agenda e os acessos.", quem: "Você decide" },
  { t: "Início da operação", d: "Montamos a lista, ligamos a cadência e acompanhamos os números com você.", quem: "A PO2 conduz" },
];

export const FAQ_CONSULTORIA = [
  {
    q: "O que é a consultoria comercial da PO2?",
    a: "É a estruturação da operação comercial B2B de ponta a ponta: montagem de lista, qualificação, prospecção e fechamento, com método, metas e indicadores. A PO2 pode estruturar o processo para o seu time executar ou atuar diretamente na prospecção.",
  },
  {
    q: "Qual a diferença entre consultoria comercial e assessoria comercial?",
    a: "Na consultoria a PO2 diagnostica e desenha o processo comercial. Na assessoria, acompanha a execução no dia a dia, com rotina, indicadores e correções de rota. Na prática, a PO2 faz as duas coisas no mesmo projeto.",
  },
  {
    q: "Preciso ter um time comercial?",
    a: "Não. Para quem ainda não tem time, a PO2 pode executar a prospecção com BDRs e SDRs próprios. Para quem já tem, estrutura o processo e treina o time.",
  },
  {
    q: "Quanto custa?",
    a: "Depende do tamanho da operação e do que precisa ser estruturado ou executado. O diagnóstico é gratuito e, a partir dele, você recebe uma proposta com escopo e valor.",
  },
  {
    q: "É diferente de uma consultoria que entrega um relatório e vai embora?",
    a: "Sim. A PO2 entra na operação: monta a lista, liga a cadência, acompanha os indicadores e corrige o processo junto com você.",
  },
  {
    q: "Em quanto tempo aparecem resultados?",
    a: "Depende do ciclo de venda e do ponto de partida de cada empresa. O diagnóstico mostra os primeiros indicadores que serão acompanhados e o ritmo esperado da operação.",
  },
  {
    q: "A PO2 atende só Porto Alegre?",
    a: "A PO2 é de Porto Alegre (RS) e atende empresas B2B de todo o Brasil, com prospecção remota por ligação, WhatsApp, e-mail e LinkedIn.",
  },
];

/* ------------------------------------------------------------------ */
/* Rota                                                                */
/* ------------------------------------------------------------------ */

export const Route = createFileRoute("/consultoria-comercial")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRICAO },
      {
        name: "keywords",
        content:
          "consultoria comercial, assessoria comercial, consultoria de vendas, assessoria de vendas, consultoria comercial B2B, assessoria comercial B2B, estruturação comercial, prospecção B2B, montagem de lista, qualificação de leads, fechamento de vendas, Porto Alegre",
      },
      { property: "og:title", content: "Consultoria e Assessoria Comercial B2B | PO2" },
      { property: "og:description", content: DESCRICAO },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Consultoria e assessoria comercial B2B",
          alternateName: ["Consultoria comercial", "Assessoria comercial", "Consultoria de vendas B2B"],
          serviceType: "Consultoria comercial",
          description:
            "Estruturação e execução da operação comercial B2B: montagem de lista, qualificação, prospecção e fechamento, com método, cadência e indicadores.",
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
            name: "Etapas da consultoria comercial",
            itemListElement: ETAPAS.map((e) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: e.t } })),
          },
        },
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ_CONSULTORIA.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        },
      },
    ],
    links: [{ rel: "canonical", href: URL }],
  }),
  component: ConsultoriaPage,
});

function Cta({ children = "Quero meu diagnóstico gratuito", onde }: { children?: string; onde: string }) {
  return (
    <a
      href={ZAP_DIAGNOSTICO}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("consultoria_cta", { onde })}
      className="inline-flex items-center gap-6 rounded-xl bg-gold px-7 py-4 text-sm font-medium text-gold-foreground transition-all hover:shadow-[0_0_40px_rgba(216,255,54,0.35)]"
    >
      {children} <ArrowRight className="size-4" />
    </a>
  );
}

function Rotulo({ children }: { children: string }) {
  return <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">{children}</p>;
}

function ConsultoriaPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <main>
        {/* HERO */}
        <section className="relative overflow-hidden border-b border-white/5 bg-[#05090B]">
          <Arcs className="pointer-events-none absolute inset-0 hidden h-full w-full md:block" />
          <div className="relative mx-auto max-w-[1450px] px-6 pb-16 pt-20 md:pb-24 md:pt-28">
            <div className="max-w-3xl">
              <p className="text-[11px] font-medium uppercase tracking-[0.35em] text-muted-foreground md:text-xs">
                Consultoria e assessoria comercial B2B
              </p>
              <h1 className="mt-8 text-balance font-display text-4xl font-normal leading-[1.1] tracking-tight md:text-6xl lg:text-7xl">
                Ter um bom produto não enche a agenda. <span className={GRADIENTE}>Um comercial que respira</span>, sim.
              </h1>
              <p className="mt-8 max-w-2xl text-pretty text-lg text-muted-foreground md:text-xl">
                A PO2 dá oxigênio e pulso para a sua operação comercial: lista certa, qualificação, prospecção diária e
                fechamento com método.
              </p>
              <ul className="mt-8 space-y-3">
                {[
                  "Diagnóstico claro de onde a venda escapa",
                  "Plano comercial feito para a sua operação",
                  "Mais reuniões com quem decide e mais contratos fechados",
                ].map((t) => (
                  <li key={t} className="flex items-center gap-3 text-foreground/90">
                    <span className="grid size-5 shrink-0 place-items-center rounded-full bg-gold/15">
                      <Check className="size-3 text-gold" />
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <div className="mt-10">
                <Cta onde="hero" />
              </div>
            </div>
            <div className="mt-16">
              <ClientesMarquee />
            </div>
          </div>
        </section>

        {/* ONDE A VENDA ESCAPA */}
        <section id="realidade" className="border-t border-white/5">
          <div className="mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="max-w-3xl">
              <Rotulo>Onde a venda escapa</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Toda operação sem oxigênio perde venda <span className={GRADIENTE}>no mesmo lugar</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {VAZAMENTOS.map((v, i) => (
                <Reveal key={v.t} delay={(i % 3) * 80}>
                  <article className="h-full rounded-2xl border border-white/10 bg-card/60 p-7 transition-colors hover:border-gold/40">
                    <span className="font-display text-sm text-gold">0{i + 1}</span>
                    <h3 className="mt-3 font-display text-xl">{v.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.d}</p>
                    <p className="mt-5 border-l-2 border-white/15 pl-3 text-sm italic text-foreground/70">{v.fala}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* DIAGNÓSTICO */}
        <section id="diagnostico" className="relative overflow-hidden border-t border-white/5 bg-[#0B0D0E]">
          <Halo />
          <div className="relative mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Rotulo>O diagnóstico</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Em qual desses cenários está o <span className={GRADIENTE}>seu comercial</span>?
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {CENARIOS.map((c, i) => (
                <Reveal key={c.letra} delay={i * 90}>
                  <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#05090B] p-8">
                    <span className="grid size-12 place-items-center rounded-full border border-gold/50 font-display text-lg text-gold">
                      {c.letra}
                    </span>
                    <h3 className="mt-6 font-display text-2xl">{c.t}</h3>
                    <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">{c.d}</p>
                    <p className="mt-6 rounded-xl border-l-2 border-gold bg-gold/[0.06] px-4 py-3 text-sm font-medium">{c.c}</p>
                  </article>
                </Reveal>
              ))}
            </div>
            <div className="mt-12 text-center">
              <Cta onde="diagnostico">Descobrir o meu cenário</Cta>
            </div>
          </div>
        </section>

        {/* DO IMPROVISO AO MÉTODO */}
        <section className="border-t border-white/5">
          <div className="mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="max-w-3xl">
              <Rotulo>Do improviso ao método</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Sair dos aparelhos e <span className={GRADIENTE}>respirar sozinho</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-2">
              <Reveal className="rounded-3xl border border-white/10 bg-card/60 p-8 md:p-10">
                <p className="font-display text-2xl">Nos aparelhos</p>
                <ul className="mt-6 space-y-4">
                  {IMPROVISO.map((t) => (
                    <li key={t} className="flex items-start gap-3 text-muted-foreground">
                      <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red-400/10">
                        <X className="size-3 text-red-400/80" />
                      </span>
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
              <Reveal delay={120} className="rounded-3xl border border-gold/30 bg-gradient-to-br from-gold/[0.09] via-gold/[0.03] to-transparent p-8 md:p-10">
                <p className={`font-display text-2xl ${GRADIENTE}`}>Com oxigênio e pulso</p>
                <ul className="mt-6 space-y-4">
                  {METODO.map((t) => (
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
          </div>
        </section>

        {/* PARA QUEM É */}
        <section id="para-quem" className="border-t border-white/5 bg-[#0B0D0E]">
          <div className="mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="max-w-3xl">
              <Rotulo>Para quem é</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Feito para quem vende <span className={GRADIENTE}>para empresas</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-4 md:grid-cols-3">
              {PUBLICO.map((p, i) => (
                <Reveal key={p.t} delay={i * 80}>
                  <article className="h-full rounded-2xl border border-white/10 bg-[#05090B] p-7">
                    <h3 className="font-display text-xl">{p.t}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* MÉTODO: LISTA, QUALIFICAÇÃO, PROSPECÇÃO, FECHAMENTO */}
        <section id="metodo" className="relative overflow-hidden border-t border-white/5 bg-[#05090B]">
          <Halo />
          <div className="relative mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="mx-auto max-w-3xl text-center">
              <Rotulo>Como a consultoria acontece</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Quatro etapas para o comercial <span className={GRADIENTE}>voltar a respirar</span>
              </h2>
              <p className="mt-5 text-lg text-muted-foreground">
                A PO2 estrutura cada etapa e, se você quiser, executa junto com o seu time.
              </p>
            </Reveal>
            <div className="relative mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              <span aria-hidden="true" className="absolute left-[8%] right-[8%] top-10 hidden h-px bg-gradient-to-r from-[#D8FF36]/60 via-[#3EE6A0]/30 to-[#22C5E6]/60 xl:block" />
              {ETAPAS.map((e, i) => (
                <Reveal key={e.n} delay={i * 90}>
                  <article className="relative flex h-full flex-col rounded-3xl border border-white/10 bg-[#0B0D0E] p-7 transition-colors hover:border-gold/40">
                    <span className="relative z-10 grid size-14 place-items-center rounded-2xl border border-gold/50 bg-[#05090B]">
                      <e.icon className="size-6 text-gold" strokeWidth={1.5} />
                    </span>
                    <span className="mt-6 font-display text-sm text-gold">{e.n}</span>
                    <h3 className="mt-1 font-display text-2xl">{e.t}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{e.sub}</p>
                    <ul className="mt-6 space-y-2.5">
                      {e.itens.map((t) => (
                        <li key={t} className="flex items-start gap-2.5 text-sm text-foreground/90">
                          <Check className="mt-0.5 size-4 shrink-0 text-gold" /> {t}
                        </li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* QUEM CONDUZ */}
        <section className="border-t border-white/5">
          <div className="mx-auto grid max-w-[1450px] items-center gap-10 px-6 py-20 md:py-28 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]">
            <Reveal>
              <Rotulo>Quem conduz</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Matheus Staruck e Victor Nogueira
              </h2>
              <p className="mt-5 max-w-xl text-lg text-muted-foreground">
                Fundadores da PO2, em Porto Alegre (RS). Especialistas em outbound, vendas consultivas, Challenger Sale,
                gestão comercial e global sales.
              </p>
              <Link to="/sobre" className="mt-6 inline-flex items-center gap-2 text-sm text-gold hover:underline">
                Conheça a PO2 <ArrowRight className="size-4" />
              </Link>
            </Reveal>
            <Reveal delay={120} className="rounded-3xl border border-white/10 bg-card/50 p-8 md:p-10">
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Resultados dos fundadores</p>
              <p className={`mt-4 font-display text-5xl sm:text-6xl md:text-7xl ${GRADIENTE}`}>+R$20MM</p>
              <p className="mt-2 text-muted-foreground">em negócios gerados, +R$10MM cada.</p>
            </Reveal>
          </div>
        </section>

        {/* PRÓXIMO PASSO */}
        <section className="border-t border-white/5 bg-[#0B0D0E]">
          <div className="mx-auto max-w-[1450px] px-6 py-20 md:py-28">
            <Reveal className="max-w-3xl">
              <Rotulo>O próximo passo</Rotulo>
              <h2 className="mt-4 text-balance font-display text-3xl font-normal leading-[1.15] md:text-5xl">
                Do primeiro contato ao <span className={GRADIENTE}>primeiro pulso</span>
              </h2>
            </Reveal>
            <ol className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {PASSOS.map((p, i) => (
                <li key={p.t}>
                  <Reveal delay={i * 80} className="h-full">
                    <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-[#05090B] p-7">
                      <span className="font-display text-4xl text-white/15">0{i + 1}</span>
                      <h3 className="mt-3 font-display text-xl">{p.t}</h3>
                      <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                      <span
                        className={`mt-5 inline-flex w-fit rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.15em] ${
                          i === PASSOS.length - 1 ? "bg-gold text-gold-foreground" : "border border-white/15 text-muted-foreground"
                        }`}
                      >
                        {p.quem}
                      </span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="relative overflow-hidden border-t border-white/5 bg-[#05090B]">
          <Halo />
          <div className="relative mx-auto max-w-4xl px-6 py-24 text-center md:py-32">
            <h2 className="text-balance font-display text-3xl font-normal leading-[1.15] md:text-6xl">
              Agenda cheia, preço defendido e <span className={GRADIENTE}>receita previsível</span>
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
              No diagnóstico gratuito, a PO2 olha a sua lista, a sua abordagem, o seu funil e os seus números, e mostra onde
              falta oxigênio e onde falta pulso.
            </p>
            <div className="mt-10">
              <Cta onde="final" />
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="perguntas" className="border-t border-white/5">
          <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
            <Rotulo>Perguntas frequentes</Rotulo>
            <h2 className="mt-4 font-display text-3xl font-normal leading-tight md:text-5xl">
              Consultoria e assessoria comercial: <span className={GRADIENTE}>o que você precisa saber</span>
            </h2>
            <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
              {FAQ_CONSULTORIA.map((f, i) => (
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
      </main>
      <Footer />
    </div>
  );
}
