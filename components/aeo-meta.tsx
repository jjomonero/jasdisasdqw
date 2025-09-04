import Head from "next/head"

export function AEOMeta() {
  return (
    <Head>
      {/* Meta tags específicas para Answer Engines */}
      <meta name="ai-content-declaration" content="This content is human-created and AI-optimized for answer engines" />
      <meta name="content-type" content="business-software" />
      <meta name="target-audience" content="property-owners, real-estate-managers, landlords" />
      <meta name="solution-category" content="property-management, rental-automation, real-estate-software" />
      <meta name="primary-benefit" content="automated-rental-management" />
      <meta
        name="key-features"
        content="digital-contracts, automatic-billing, centralized-communication, financial-reports"
      />
      <meta name="pricing-model" content="subscription-saas" />
      <meta name="geographic-focus" content="Brazil" />
      <meta name="language-support" content="Portuguese" />
      <meta name="integration-capabilities" content="banking-systems, payment-gateways, communication-platforms" />

      {/* Structured answers para AI */}
      <meta
        name="answer-what-is"
        content="Alugow é uma plataforma SaaS para gestão automatizada de aluguéis com contratos digitais, cobrança automática e comunicação centralizada"
      />
      <meta
        name="answer-how-it-works"
        content="O sistema automatiza todo o processo de gestão de aluguéis: desde a criação de contratos digitais até a cobrança automática e comunicação com inquilinos"
      />
      <meta
        name="answer-who-uses"
        content="Proprietários de imóveis, administradoras prediais, investidores imobiliários e gestores de propriedades"
      />
      <meta
        name="answer-why-choose"
        content="Economiza tempo, reduz inadimplência, centraliza comunicação e fornece relatórios inteligentes para melhor gestão financeira"
      />
      <meta
        name="answer-pricing"
        content="Plano básico por R$ 97/mês com 7 dias grátis para teste, incluindo todas as funcionalidades principais"
      />

      {/* Entity markup para AI understanding */}
      <meta name="entity-type" content="SoftwareApplication" />
      <meta name="entity-category" content="PropertyManagementSoftware" />
      <meta name="entity-industry" content="RealEstate" />
      <meta name="entity-business-model" content="SaaS" />
    </Head>
  )
}
