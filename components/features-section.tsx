"use client"

import { useState } from "react"
import { Check, FileText, DollarSign, MessageSquare } from "lucide-react"

export function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(0)

  const tabs = [
    {
      id: "contratos",
      title: "Gestão de Contratos",
      icon: FileText,
      features: [
        "Gerador de Contratos Personalizáveis",
        "Assinatura Digital Integrada",
        "Histórico de Versões",
        "Controle de Vistorias",
      ],
      image: "/contract-management-dashboard.png",
    },
    {
      id: "financeiro",
      title: "Controle Financeiro",
      icon: DollarSign,
      features: [
        "Emissão de Boletos via Gateway",
        "Dashboard de Inadimplência",
        "Cálculo de Reajuste Automático (IGP-M/IPCA)",
        "Exportação de Relatórios",
      ],
      image: "/financial-dashboard.png",
    },
    {
      id: "comunicacao",
      title: "Comunicação Automatizada",
      icon: MessageSquare,
      features: [
        "Notificações de Cobrança",
        "Envio de Contratos e Documentos",
        "Assistente para 2ª Via e Dúvidas",
        "Registro de Tickets de Manutenção",
      ],
      image: "/whatsapp-automated-chat.png",
    },
  ]

  return (
    <section id="beneficios" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center text-graphite mb-16">
          Uma plataforma projetada para o locador moderno.
        </h2>

        {/* Tabs */}
        <div className="flex flex-wrap justify-center mb-12 border-b">
          {tabs.map((tab, index) => (
            <button
              key={index}
              onClick={() => setActiveTab(index)}
              className={`flex items-center gap-2 px-6 py-4 font-semibold transition-all duration-300 ${
                activeTab === index ? "text-emerald border-b-2 border-emerald" : "text-medium-gray hover:text-graphite"
              }`}
            >
              <tab.icon className="h-5 w-5" />
              {tab.title}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Features List */}
          <div className="space-y-6">
            {tabs[activeTab].features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-emerald rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
                <span className="text-graphite font-medium">{feature}</span>
              </div>
            ))}
          </div>

          {/* Image */}
          <div className="relative">
            <img
              src={tabs[activeTab].image || "/placeholder.svg"}
              alt={tabs[activeTab].title}
              className="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
