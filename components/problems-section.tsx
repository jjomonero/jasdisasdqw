import { Card, CardContent } from "@/components/ui/card"
import { Files, AlarmClockOff, MessagesSquare } from "lucide-react"

export function ProblemsSection() {
  const problems = [
    {
      icon: Files,
      title: "Caos de Documentos",
      description:
        "Contratos impressos, PDFs em e-mails e comprovantes no WhatsApp. Encontre qualquer documento em segundos.",
    },
    {
      icon: AlarmClockOff,
      title: "Atraso na Cobrança",
      description:
        "Esquecer de enviar boletos ou cobrar juros de pagamentos atrasados. Nossa automação garante que você nunca perca um prazo.",
    },
    {
      icon: MessagesSquare,
      title: "Comunicação Repetitiva",
      description:
        "Responder as mesmas perguntas sobre 2ª via, vencimento e reajuste. Deixe nosso assistente virtual cuidar disso.",
    },
  ]

  return (
    <section className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-4xl font-bold text-center text-graphite mb-16">Sua rotina de locador parece com isso?</h2>

        <div className="grid md:grid-cols-3 gap-8">
          {problems.map((problem, index) => (
            <Card key={index} className="group hover:border-emerald transition-all duration-300 hover:shadow-lg">
              <CardContent className="p-8 text-center">
                <div className="mb-6">
                  <problem.icon className="h-12 w-12 text-emerald mx-auto" />
                </div>
                <h3 className="text-xl font-semibold text-graphite mb-4">{problem.title}</h3>
                <p className="text-medium-gray leading-relaxed">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
