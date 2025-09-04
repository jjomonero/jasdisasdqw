import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Shield, Lock, Eye, Server, FileCheck, Users } from "lucide-react"

export default function SegurancaPage() {
  const securityFeatures = [
    {
      icon: Shield,
      title: "Criptografia de Ponta",
      description: "Todos os dados são criptografados com AES-256, o mesmo padrão usado por bancos e governos.",
    },
    {
      icon: Lock,
      title: "Autenticação Segura",
      description: "Autenticação de dois fatores (2FA) e login seguro para proteger sua conta.",
    },
    {
      icon: Server,
      title: "Infraestrutura Confiável",
      description: "Hospedagem em servidores AWS com 99.9% de uptime e backups automáticos.",
    },
    {
      icon: Eye,
      title: "Monitoramento 24/7",
      description: "Monitoramento contínuo de segurança e detecção de ameaças em tempo real.",
    },
    {
      icon: FileCheck,
      title: "Conformidade LGPD",
      description: "Totalmente adequado à Lei Geral de Proteção de Dados brasileira.",
    },
    {
      icon: Users,
      title: "Controle de Acesso",
      description: "Permissões granulares e controle total sobre quem acessa seus dados.",
    },
  ]

  const certifications = [
    { name: "ISO 27001", description: "Gestão de Segurança da Informação" },
    { name: "LGPD", description: "Lei Geral de Proteção de Dados" },
    { name: "SSL/TLS", description: "Certificado de Segurança" },
    { name: "SOC 2", description: "Controles de Segurança" },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-white py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <Shield className="h-16 w-16 text-emerald-600 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-graphite-intense mb-6">Segurança e Privacidade</h1>
            <p className="text-xl text-gray-600 mb-8">
              Seus dados estão protegidos pelos mais altos padrões de segurança
            </p>
          </div>
        </section>

        {/* Security Features */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold text-center text-graphite-intense mb-12">Como Protegemos Seus Dados</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {securityFeatures.map((feature, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="p-3 bg-emerald-100 rounded-lg w-fit mb-4">
                      <feature.icon className="h-6 w-6 text-emerald-600" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Certifications */}
        <section className="py-16 px-4 bg-gray-50">
          <div className="container mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-center text-graphite-intense mb-12">Certificações e Conformidade</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <Card key={index}>
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <Badge variant="secondary" className="mb-2">
                          {cert.name}
                        </Badge>
                        <p className="text-gray-600">{cert.description}</p>
                      </div>
                      <Shield className="h-8 w-8 text-emerald-600" />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Privacy Policy */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <Card className="bg-emerald-50 border-emerald-200">
              <CardHeader className="text-center">
                <CardTitle className="text-2xl">Compromisso com sua Privacidade</CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-6">
                  Nunca vendemos, compartilhamos ou utilizamos seus dados para fins não autorizados. Você tem controle
                  total sobre suas informações.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Badge variant="outline">Dados Criptografados</Badge>
                  <Badge variant="outline">Backups Seguros</Badge>
                  <Badge variant="outline">Acesso Controlado</Badge>
                  <Badge variant="outline">Auditoria Contínua</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
