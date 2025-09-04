import { Button } from "@/components/ui/button"

export function FinalCTASection() {
  return (
    <section className="py-20 px-4 bg-gradient-to-r from-emerald to-emerald-dark bg-black">
      <div className="container mx-auto max-w-4xl text-center">
        <h1 className="text-5xl font-bold text-white mb-6">Sua nova era na gestão de aluguéis começa agora.</h1>

        <p className="text-xl text-white/90 mb-12 leading-relaxed">
          Sem taxas de instalação. Sem contratos de fidelidade. Apenas mais tempo, mais controle e mais profissionalismo
          para você.
        </p>

        <div className="space-y-4">
          <Button className="bg-white text-emerald hover:bg-gray-100 px-12 py-4 rounded-lg font-bold text-xl shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            Criar minha conta grátis
          </Button>
          <p className="text-white/80 text-sm">Download do app disponível após o registro.</p>
        </div>
      </div>
    </section>
  )
}
