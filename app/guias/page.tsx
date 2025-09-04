import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Download, BookOpen, Users, TrendingUp } from "lucide-react"

export default function GuiasPage() {
  const guides = [
    {
      title: "Guia do Locador Iniciante",
      description: "Tudo que você precisa saber para começar no mercado de locação",
      pages: "24 páginas",
      icon: BookOpen,
      topics: ["Primeiros passos", "Documentação", "Precificação", "Marketing"],
    },
    {
      title: "Manual de Gestão Financeira",
      description: "Como organizar e otimizar as finanças dos seus imóveis",
      pages: "32 páginas",
      icon: TrendingUp,
      topics: ["Fluxo de caixa", "Impostos", "Reservas", "Investimentos"],
    },
    {
      title: "Relacionamento com Inquilinos",
      description: "Estratégias para manter bons relacionamentos e reduzir rotatividade",
      pages: "18 páginas",
      icon: Users,
      topics: ["Comunicação", "Manutenção", "Renovações", "Resolução de conflitos"],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-white py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-graphite-intense mb-6">Guias para Locadores</h1>
            <p className="text-xl text-gray-600 mb-8">
              Materiais exclusivos para maximizar seus resultados na locação de imóveis
            </p>
          </div>
        </section>

        {/* Guides Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {guides.map((guide, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="p-2 bg-emerald-100 rounded-lg">
                        <guide.icon className="h-6 w-6 text-emerald-600" />
                      </div>
                      <span className="text-sm text-gray-500">{guide.pages}</span>
                    </div>
                    <CardTitle className="text-xl mb-2">{guide.title}</CardTitle>
                    <p className="text-gray-600 mb-4">{guide.description}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div>
                        <h4 className="font-semibold text-sm mb-2">Tópicos abordados:</h4>
                        <div className="flex flex-wrap gap-2">
                          {guide.topics.map((topic, i) => (
                            <span key={i} className="text-xs bg-gray-100 px-2 py-1 rounded">
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                      <Button className="w-full">
                        <Download className="h-4 w-4 mr-2" />
                        Download Gratuito
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
