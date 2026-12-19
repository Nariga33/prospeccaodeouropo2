import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { WhatsAppFloat } from "@/components/po2/WhatsAppFloat";
import { PO2_EMAIL, PO2_INSTAGRAM_URL, PO2_LINKEDIN_URL, PO2_PHONE_DISPLAY } from "@/lib/contact";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "PO2: Estruturação Comercial e Prospecção B2B | Porto Alegre" },
      {
        name: "description",
        content:
          "A PO2 estrutura e acelera áreas comerciais B2B com processos, tecnologia e mentoria. BDR, SDR e closer com método. Sediada em Porto Alegre (RS), atende todo o Brasil.",
      },
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1" },
      { name: "theme-color", content: "#101314" },
      { property: "og:site_name", content: "PO2" },
      { property: "og:locale", content: "pt_BR" },
      { name: "author", content: "PO2 - Matheus Staruck" },
      {
        property: "og:title",
        content: "PO2 - Oxigênio Comercial",
      },
      {
        property: "og:description",
        content:
          "Assessoria comercial B2B: estruturação e desenvolvimento comercial, da montagem de lista e do pitch ao fechamento, com método, oxigênio e pulso.",
      },
      { property: "og:type", content: "website" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "PO2 - Oxigênio Comercial",
      },
      {
        name: "twitter:description",
        content:
          "Assessoria comercial B2B: estruturação e desenvolvimento comercial, da montagem de lista e do pitch ao fechamento, com método, oxigênio e pulso.",
      },
      {
        property: "og:image",
        content:
          "https://pulsepo2.com/og-po2.png",
      },
      {
        name: "twitter:image",
        content:
          "https://pulsepo2.com/og-po2.png",
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "PO2",
          url: "https://pulsepo2.com/",
          inLanguage: "pt-BR",
        },
      },
      {
        "script:ld+json": {
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "PO2 - Oxigênio Comercial",
          alternateName: ["PO2", "Prospecção de Ouro 2.0"],
          logo: "https://pulsepo2.com/icon-512.png",
          image: "https://pulsepo2.com/og-po2.png",
          description:
            "Assessoria comercial B2B focada em estruturação e desenvolvimento comercial: montagem de lista, refinamento de pitch, processo comercial, ICP, cadência, treinamento de time e gestão de indicadores. Sediada em Porto Alegre, Rio Grande do Sul, atendendo todo o Brasil.",
          url: "https://pulsepo2.com/",
          telephone: `+55${PO2_PHONE_DISPLAY.replace(/[^\d]/g, "")}`,
          email: PO2_EMAIL,
          areaServed: [
            { "@type": "City", name: "Porto Alegre" },
            { "@type": "State", name: "Rio Grande do Sul" },
            { "@type": "Country", name: "Brasil" },
          ],
          address: {
            "@type": "PostalAddress",
            addressLocality: "Porto Alegre",
            addressRegion: "RS",
            addressCountry: "BR",
          },
          founder: [
            {
              "@type": "Person",
              name: "Matheus Staruck",
              jobTitle: "Founder & CEO",
              worksFor: { "@type": "Organization", name: "PO2 - Oxigênio Comercial" },
              knowsAbout: [
                "Prospecção B2B",
                "Outbound",
                "Inbound",
                "BDR",
                "SDR",
                "Vendas consultivas",
                "Gestão comercial",
              ],
              sameAs: [PO2_LINKEDIN_URL],
            },
            {
              "@type": "Person",
              name: "Victor Nogueira",
              jobTitle: "Co-Founder",
              worksFor: { "@type": "Organization", name: "PO2 - Oxigênio Comercial" },
              knowsAbout: [
                "Vendas consultivas",
                "Geração de demanda",
                "Global Markets",
                "Prospecção B2B",
              ],
            },
          ],
          knowsAbout: [
            "Assessoria comercial",
            "Assessoria comercial B2B",
            "Desenvolvimento comercial",
            "Estruturação comercial",
            "Estruturação de time comercial",
            "Montagem de lista de prospecção",
            "Pitch de vendas",
            "Processo comercial",
            "Playbook de vendas",
            "Treinamento de vendas",
            "Mentoria comercial",
            "Prospecção B2B",
            "Qualificação de leads",
            "Gestão de indicadores comerciais",
            "BDR",
            "SDR",
            "Closer",
          ],
          sameAs: [PO2_LINKEDIN_URL, PO2_INSTAGRAM_URL],
          makesOffer: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Assessoria comercial B2B",
                description: "Estruturação e desenvolvimento da operação comercial de ponta a ponta, com rotina, metas e indicadores.",
                url: "https://pulsepo2.com/solucoes",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Montagem de lista de prospecção",
                description: "Definição de ICP e persona e montagem de lista segmentada e validada com os decisores certos.",
                url: "https://pulsepo2.com/solucoes",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Refinamento de pitch",
                description: "Abordagem, script e quebra de objeções testados com o time.",
                url: "https://pulsepo2.com/solucoes",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Desenvolvimento de time comercial",
                description: "Treinamento e mentoria de BDRs, SDRs e closers no método PO2.",
                url: "https://pulsepo2.com/mentoria",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "PO2 Pulse",
                description: "CRM de prospecção com funil, WhatsApp com SDR de IA, discador e cadências.",
                url: "https://pulsepo2.com/pulse",
              },
            },
          ],
        },
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "llms.txt", href: "/llms.txt" },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/icon-48.png" },
      { rel: "icon", type: "image/png", sizes: "96x96", href: "/icon-96.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/icon-192.png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700&family=DM+Sans:wght@400;500;600;700&display=swap",
      },
    ],
    scripts: [
      {
        src: "https://www.googletagmanager.com/gtag/js?id=AW-18373667171",
        async: true,
      },
      {
        children: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'AW-18373667171');`,
      },
      {
        children: `function initApollo(){var n=Math.random().toString(36).substring(7),o=document.createElement("script");
o.src="https://assets.apollo.io/micro/website-tracker/tracker.iife.js?nocache="+n,o.async=!0,o.defer=!0,
o.onload=function(){window.trackingFunctions.onLoad({appId:"6a7f4d2ab9f7e2000c6d443b"})},
document.head.appendChild(o)}initApollo();`,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <WhatsAppFloat />
      <Toaster theme="dark" position="top-center" richColors />
    </QueryClientProvider>
  );
}
