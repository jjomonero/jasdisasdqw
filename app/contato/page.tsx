import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Clock } from "lucide-react"

export default function ContatoPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-white py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold text-graphite-intense mb-6">Entre em Contato</h1>
            <p className="text-xl text-gray-600 mb-8">
              Estamos aqui para ajudar você a transformar sua gestão de imóveis
            </p>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle>Envie sua Mensagem</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input placeholder="Seu nome" />
                    <Input placeholder="Seu email" type="email" />
                  </div>
                  <Input placeholder="Assunto" />
                  <Textarea placeholder="Sua mensagem" rows={6} />
                  <Button className="w-full">Enviar Mensagem</Button>
                </CardContent>
              </Card>

              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-graphite-intense mb-6">Informações de Contato</h2>
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Mail className="h-5 w-5 text-emerald-600" />
                      <span>jfreitasdancer@gmail.com</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Phone className="h-5 w-5 text-emerald-600" />
                      <span>+55 (11) 99999-9999</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-emerald-600" />
                      <span>São Paulo, SP - Brasil</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-emerald-600" />
                      <span>Seg - Sex: 9h às 18h</span>
                    </div>
                  </div>
                </div>

                <Card className="bg-emerald-50 border-emerald-200">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2">Suporte Prioritário</h3>
                    <p className="text-gray-600 mb-4">Clientes Alugow têm acesso ao nosso suporte especializado 24/7</p>
                    <Button variant="outline">Acessar Suporte</Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
