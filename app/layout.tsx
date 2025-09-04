import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
})

export const metadata: Metadata = {
  title: "Alugow - Gestão de Aluguéis Automatizada | Software SaaS para Proprietários",
  description:
    "A gestão de aluguéis que automatiza o seu sucesso. Contratos digitais, cobranças automáticas, comunicação centralizada e relatórios inteligentes. Solução completa para proprietários de imóveis.",
  keywords: [
    "gestão de aluguéis",
    "software imobiliário",
    "contratos digitais",
    "cobrança automática",
    "proprietário de imóveis",
    "administração predial",
    "SaaS imobiliário",
    "automação imobiliária",
    "gestão de inquilinos",
    "relatórios imobiliários",
  ],
  authors: [{ name: "Alugow" }],
  creator: "Alugow",
  publisher: "Alugow",
  category: "Software",
  classification: "Business Software",
  generator: "v0.app",
  applicationName: "Alugow",
  referrer: "origin-when-cross-origin",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "https://alugow.com",
    siteName: "Alugow",
    title: "Alugow - Gestão de Aluguéis Automatizada",
    description:
      "A gestão de aluguéis que automatiza o seu sucesso. Contratos digitais, cobranças automáticas e comunicação centralizada.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Alugow - Gestão de Aluguéis Automatizada",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@alugow",
    creator: "@alugow",
    title: "Alugow - Gestão de Aluguéis Automatizada",
    description:
      "A gestão de aluguéis que automatiza o seu sucesso. Contratos digitais, cobranças automáticas e comunicação centralizada.",
    images: ["/twitter-image.jpg"],
  },
  alternates: {
    canonical: "https://alugow.com",
    languages: {
      "pt-BR": "https://alugow.com",
    },
  },
  verification: {
    google: "google-site-verification-code",
    yandex: "yandex-verification-code",
    yahoo: "yahoo-site-verification-code",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} antialiased`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": "https://alugow.com/#organization",
                  name: "Alugow",
                  url: "https://alugow.com",
                  logo: {
                    "@type": "ImageObject",
                    url: "https://alugow.com/logo.png",
                    width: 200,
                    height: 60,
                  },
                  description: "Plataforma SaaS para gestão automatizada de aluguéis e propriedades imobiliárias",
                  foundingDate: "2024",
                  contactPoint: {
                    "@type": "ContactPoint",
                    telephone: "+55-11-99999-9999",
                    contactType: "customer service",
                    availableLanguage: "Portuguese",
                  },
                  sameAs: [
                    "https://www.linkedin.com/company/alugow",
                    "https://www.instagram.com/alugow",
                    "https://twitter.com/alugow",
                  ],
                },
                {
                  "@type": "WebSite",
                  "@id": "https://alugow.com/#website",
                  url: "https://alugow.com",
                  name: "Alugow",
                  description: "Gestão de aluguéis automatizada com contratos digitais e cobranças automáticas",
                  publisher: {
                    "@id": "https://alugow.com/#organization",
                  },
                  potentialAction: [
                    {
                      "@type": "SearchAction",
                      target: {
                        "@type": "EntryPoint",
                        urlTemplate: "https://alugow.com/search?q={search_term_string}",
                      },
                      "query-input": "required name=search_term_string",
                    },
                  ],
                },
                {
                  "@type": "SoftwareApplication",
                  "@id": "https://alugow.com/#software",
                  name: "Alugow",
                  description: "Software SaaS para gestão automatizada de aluguéis e propriedades imobiliárias",
                  url: "https://alugow.com",
                  applicationCategory: "BusinessApplication",
                  operatingSystem: "Web Browser",
                  offers: {
                    "@type": "Offer",
                    price: "29.90",
                    priceCurrency: "BRL",
                    priceValidUntil: "2025-12-31",
                    availability: "https://schema.org/InStock",
                  },
                  aggregateRating: {
                    "@type": "AggregateRating",
                    ratingValue: "4.8",
                    reviewCount: "127",
                    bestRating: "5",
                    worstRating: "1",
                  },
                  featureList: [
                    "Contratos digitais automatizados",
                    "Cobrança automática de aluguéis",
                    "Comunicação centralizada com inquilinos",
                    "Relatórios financeiros inteligentes",
                    "Gestão de manutenções",
                    "Dashboard analítico completo",
                    "IA integrada",
                    "Suporte 24/7",
                  ],
                },
                {
                  "@type": "FAQPage",
                  "@id": "https://alugow.com/#faq",
                  mainEntity: [
                    {
                      "@type": "Question",
                      name: "O que é o Alugow?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "O Alugow é uma plataforma SaaS completa para gestão automatizada de aluguéis e propriedades imobiliárias. Oferece contratos digitais, cobrança automática, comunicação centralizada e relatórios inteligentes para proprietários de imóveis.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Como funciona a cobrança automática?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "O sistema envia automaticamente cobranças por email, WhatsApp e SMS nas datas programadas. Integra-se com bancos e sistemas de pagamento para facilitar o recebimento e controle financeiro.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Posso gerenciar múltiplas propriedades?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "Sim, o Alugow permite gerenciar quantas propriedades você precisar em uma única plataforma, com dashboard centralizado e relatórios consolidados.",
                      },
                    },
                    {
                      "@type": "Question",
                      name: "Qual o preço do Alugow?",
                      acceptedAnswer: {
                        "@type": "Answer",
                        text: "O plano completo custa R$ 29,90/mês e inclui todas as funcionalidades: contratos digitais, cobrança automática, comunicação centralizada, relatórios, IA integrada e suporte 24/7. Oferecemos 7 dias grátis para teste.",
                      },
                    },
                  ],
                },
              ],
            }),
          }}
        />

        <meta name="theme-color" content="#2563eb" />
        <meta name="msapplication-TileColor" content="#2563eb" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />

        {/* Preconnect para performance */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        {/* Favicon e ícones */}
        <link rel="icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/manifest.json" />
      </head>
      <body>{children}</body>
    </html>
  )
}
