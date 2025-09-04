import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { HelpCircle, MessageCircle } from "lucide-react"

export default function FAQPage() {
  const faqs = [
    {
      question: "Como funciona o período de teste gratuito?",
      answer:
        "Oferecemos 14 dias de teste gratuito com acesso completo a todas as funcionalidades. Não é necessário cartão de crédito para começar.",
    },
    {
      question: "Posso cancelar minha assinatura a qualquer momento?",
      answer:
        "Sim, você pode cancelar sua assinatura a qualquer momento sem taxas de cancelamento. Seus dados ficam seguros por 30 dias após o cancelamento.",
    },
    {
      question: "Como funciona a integração bancária?",
      answer:
        "Integramos com os principais bancos brasileiros via Open Banking, permitindo conciliação automática de pagamentos e geração de relatórios financeiros.",
    },
    {
      question: "Os contratos digitais têm validade jurídica?",
      answer:
        "Sim, todos os contratos gerados seguem a legislação brasileira e têm validade jurídica completa, incluindo assinatura digital certificada.",
    },
    {
      question: "Como funciona o suporte ao cliente?",
      answer:
        "Oferecemos suporte 24/7 via chat, email e WhatsApp. Clientes premium têm acesso a suporte telefônico prioritário.",
    },
    {
      question: "Posso gerenciar quantos imóveis?",
      answer:
        "Não há limite de imóveis no plano único. Você pode gerenciar desde 1 até milhares de propriedades na mesma conta.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <Header />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-emerald-50 to-white py-16 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <HelpCircle className="h-16 w-16 text-emerald-600 mx-auto mb-6" />
            <h1 className="text-4xl md:text-5xl font-bold text-graphite-intense mb-6">Perguntas Frequentes</h1>
            <p className="text-xl text-gray-600 mb-8">Encontre respostas para as dúvidas mais comuns sobre o Alugow</p>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-16 px-4">
          <div className="container mx-auto max-w-4xl">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border rounded-lg px-6">
                  <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-gray-600 pb-4">{faq.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

            {/* Contact Support */}
            <Card className="mt-12 bg-emerald-50 border-emerald-200">
              <CardHeader className="text-center">
                <CardTitle className="flex items-center justify-center space-x-2">
                  <MessageCircle className="h-6 w-6 text-emerald-600" />
                  <span>Não encontrou sua resposta?</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-gray-600 mb-4">Nossa equipe de suporte está pronta para ajudar você</p>
                <Button>Falar com Suporte</Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
