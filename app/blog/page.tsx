import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, User, ArrowRight } from "lucide-react"

export default function BlogPage() {
  const posts = [
    {
      id: 1,
      title: "Como Automatizar a Cobrança de Aluguéis em 2024",
      excerpt: "Descubra as melhores práticas para automatizar cobranças e reduzir inadimplência.",
      category: "Gestão",
      date: "15 Jan 2024",
      author: "Equipe Alugow",
      readTime: "5 min",
    },
    {
      id: 2,
      title: "Guia Completo: Contratos de Locação Digitais",
      excerpt: "Tudo que você precisa saber sobre contratos digitais e sua validade jurídica.",
      category: "Jurídico",
      date: "12 Jan 2024",
      author: "Dr. Carlos Silva",
      readTime: "8 min",
    },
    {
      id: 3,
      title: "5 Erros Comuns na Gestão de Imóveis",
      excerpt: "Evite os principais erros que podem prejudicar sua rentabilidade.",
      category: "Dicas",
      date: "10 Jan 2024",
      author: "Ana Santos",
      readTime: "6 min",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-white py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-graphite-intense mb-6">Blog Alugow</h1>
            <p className="text-xl text-gray-600 mb-8">
              Insights, dicas e tendências para maximizar seus investimentos imobiliários
            </p>
          </div>
        </section>

        {/* Posts Grid */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => (
                <Card key={post.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <Badge variant="secondary">{post.category}</Badge>
                      <span className="text-sm text-gray-500">{post.readTime}</span>
                    </div>
                    <CardTitle className="text-xl mb-2">{post.title}</CardTitle>
                    <p className="text-gray-600">{post.excerpt}</p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-500">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{post.date}</span>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm">
                        <ArrowRight className="h-4 w-4" />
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
