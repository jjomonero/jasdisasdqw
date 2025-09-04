export function StructuredData() {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://alugow.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Gestão de Aluguéis",
        item: "https://alugow.com/#solucao",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Funcionalidades",
        item: "https://alugow.com/#funcionalidades",
      },
    ],
  }

  const serviceData = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Gestão de Aluguéis Automatizada",
    description:
      "Serviço completo de gestão automatizada de propriedades e aluguéis com contratos digitais e cobrança automática",
    provider: {
      "@type": "Organization",
      name: "Alugow",
      url: "https://alugow.com",
    },
    areaServed: {
      "@type": "Country",
      name: "Brasil",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Planos Alugow",
      itemListElement: [
        {
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: "Plano Completo",
          },
          price: "29.90",
          priceCurrency: "BRL",
        },
      ],
    },
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbData),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(serviceData),
        }}
      />
    </>
  )
}
