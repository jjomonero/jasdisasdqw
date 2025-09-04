"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X, Star, Zap, Shield, Users } from "lucide-react"

const competitors = [
  {
    name: "Concorrente A",
    price: "R$ 89,90",
    features: {
      "Gestão de Contratos": true,
      "Controle Financeiro": true,
      "Relatórios Avançados": false,
      "App Mobile": false,
      "Suporte 24/7": false,
      "IA Integrada": false,
      "Automação de Cobrança": true,
      "Dashboard Personalizado": false,
      "Backup Automático": true,
      "Multi-usuários": false,
    },
  },
  {
    name: "Concorrente B",
    price: "R$ 149,90",
    features: {
      "Gestão de Contratos": true,
      "Controle Financeiro": true,
      "Relatórios Avançados": true,
      "App Mobile": true,
      "Suporte 24/7": false,
      "IA Integrada": false,
      "Automação de Cobrança": true,
      "Dashboard Personalizado": true,
      "Backup Automático": true,
      "Multi-usuários": true,
    },
  },
  {
    name: "Alugow",
    price: "R$ 29,90",
    features: {
      "Gestão de Contratos": true,
      "Controle Financeiro": true,
      "Relatórios Avançados": true,
      "App Mobile": true,
      "Suporte 24/7": true,
      "IA Integrada": true,
      "Automação de Cobrança": true,
      "Dashboard Personalizado": true,
      "Backup Automático": true,
      "Multi-usuários": true,
    },
  },
]

const features = [
  "Gestão de Contratos",
  "Controle Financeiro",
  "Relatórios Avançados",
  "App Mobile",
  "Suporte 24/7",
  "IA Integrada",
  "Automação de Cobrança",
  "Dashboard Personalizado",
  "Backup Automático",
  "Multi-usuários",
]

const differentials = [
  {
    icon: <Zap className="h-6 w-6 text-blue-500" />,
    title: "IA Integrada",
    description: "Único com assistente de IA para otimizar sua gestão",
  },
  {
    icon: <Shield className="h-6 w-6 text-green-500" />,
    title: "Suporte 24/7",
    description: "Atendimento humanizado disponível sempre que precisar",
  },
  {
    icon: <Users className="h-6 w-6 text-purple-500" />,
    title: "Melhor Custo-Benefício",
    description: "Todos os recursos por apenas R$ 29,90/mês",
  },
  {
    icon: <Star className="h-6 w-6 text-yellow-500" />,
    title: "Experiência Completa",
    description: "Plataforma web + app mobile + automações inteligentes",
  },
]

export function PricingSection() {
  const [showComparison, setShowComparison] = useState(false)

  return (
    <section id="precos" className="py-24 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">Preço Justo e Transparente</Badge>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Um Plano, Todos os Recursos</h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto">
            Sem pegadinhas, sem limites artificiais. Acesse tudo que precisa para transformar sua gestão de aluguéis por
            um preço que cabe no seu bolso.
          </p>
        </div>

        {/* Main Pricing Card */}
        <div className="max-w-lg mx-auto mb-16">
          <Card className="relative border-2 shadow-2xl border-emerald-500">
            <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
              <Badge className="text-white px-6 py-2 text-sm font-semibold bg-emerald-500">MAIS ESCOLHIDO</Badge>
            </div>

            <CardHeader className="text-center pb-8 pt-8">
              <CardTitle className="text-3xl font-bold text-slate-900">Plano Completo</CardTitle>
              <CardDescription className="text-lg text-slate-600 mt-2">
                Acesso total a todos os módulos e recursos
              </CardDescription>

              <div className="mt-8">
                <div className="flex items-center justify-center">
                  <span className="text-5xl font-bold text-green-600">R$ 29</span>
                  <span className="text-2xl text-slate-500">,90</span>
                  <span className="text-lg text-slate-500 ml-2">/mês</span>
                </div>
                <p className="text-sm text-slate-500 mt-2">Sem taxa de setup • Cancele quando quiser</p>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 gap-3">
                {[
                  "✅ Gestão completa de contratos",
                  "✅ Controle financeiro avançado",
                  "✅ Relatórios e dashboards personalizados",
                  "✅ App mobile iOS e Android",
                  "✅ Assistente de IA integrado",
                  "✅ Automação de cobranças",
                  "✅ Backup automático na nuvem",
                  "✅ Suporte 24/7 humanizado",
                  "✅ Multi-usuários ilimitados",
                  "✅ Atualizações automáticas",
                ].map((feature, index) => (
                  <div key={index} className="flex items-center text-slate-700">
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <div className="pt-6">
                <Button
                  size="lg"
                  className="w-full hover:bg-emerald-700 text-white font-semibold py-4 text-lg bg-emerald-600"
                >
                  Começar Agora - 7 Dias Grátis
                </Button>
                <p className="text-xs text-slate-500 text-center mt-3">Teste grátis por 7 dias • Sem compromisso</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Differentials */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center text-slate-900 mb-8">Por que o Alugow é a Melhor Escolha?</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {differentials.map((diff, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">{diff.icon}</div>
                <h4 className="font-semibold text-slate-900 mb-2">{diff.title}</h4>
                <p className="text-sm text-slate-600">{diff.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Comparison Toggle */}
        <div className="text-center mb-8">
          <Button
            variant="outline"
            onClick={() => setShowComparison(!showComparison)}
            className="hover:bg-blue-50 text-emerald-600 border-emerald-700"
          >
            {showComparison ? "Ocultar" : "Ver"} Comparação com Concorrentes
          </Button>
        </div>

        {/* Comparison Table */}
        {showComparison && (
          <div className="bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
            <h3 className="text-xl font-bold text-center text-slate-900 mb-6">Comparação Detalhada</h3>

            <div className="min-w-full">
              <table className="w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Recursos</th>
                    {competitors.map((comp, index) => (
                      <th key={index} className="text-center py-3 px-4">
                        <div className="space-y-1">
                          <div
                            className={`font-semibold ${comp.name === "Alugow" ? "text-emerald-600" : "text-slate-700"}`}
                          >
                            {comp.name}
                          </div>
                          <div
                            className={`text-lg font-bold ${comp.name === "Alugow" ? "text-emerald-600" : "text-slate-900"}`}
                          >
                            {comp.price}
                          </div>
                          {comp.name === "Alugow" && (
                            <Badge className="bg-green-100 text-green-700 text-xs">MELHOR PREÇO</Badge>
                          )}
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {features.map((feature, featureIndex) => (
                    <tr key={featureIndex} className="border-b hover:bg-slate-50">
                      <td className="py-3 px-4 font-medium text-slate-700">{feature}</td>
                      {competitors.map((comp, compIndex) => (
                        <td key={compIndex} className="text-center py-3 px-4">
                          {comp.features[feature] ? (
                            <Check className="h-5 w-5 text-green-500 mx-auto" />
                          ) : (
                            <X className="h-5 w-5 text-red-400 mx-auto" />
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-8 text-center">
              <p className="text-lg font-semibold text-slate-900 mb-4">
                🏆 Alugow: Mais recursos, melhor preço, suporte superior
              </p>
              <Button size="lg" className="hover:bg-emerald-700 text-white px-8 bg-emerald-600">
                Escolher o Alugow Agora
              </Button>
            </div>
          </div>
        )}

        {/* Value Proposition */}
        <div className="mt-16 text-center">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8 bg-emerald-600">
            <h3 className="text-2xl font-bold mb-4">💰 Economia Garantida de até R$ 1.440 por ano</h3>
            <p className="text-lg opacity-90 mb-6">
              Enquanto concorrentes cobram até R$ 149,90/mês, você paga apenas R$ 29,90 e ainda tem acesso a recursos
              exclusivos como IA integrada e suporte 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="text-center">
                <div className="text-3xl font-bold">R$ 29,90</div>
                <div className="text-sm opacity-75">Alugow (você)</div>
              </div>
              <div className="text-2xl">vs</div>
              <div className="text-center">
                <div className="text-3xl font-bold line-through opacity-75">R$ 149,90</div>
                <div className="text-sm opacity-75">Concorrentes</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}
