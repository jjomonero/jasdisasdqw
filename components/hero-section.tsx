import { Button } from "@/components/ui/button"
import { Rocket, MessageCircle } from "lucide-react"

export function HeroSection() {
  return (
    <section className="bg-ice pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold text-graphite leading-tight">
              A gestão de aluguéis que <span className="text-emerald">automatiza</span> o seu sucesso.
            </h1>

            <p className="text-xl text-medium-gray leading-relaxed">
              Deixe o Alugow cuidar da burocracia. Crie contratos digitais, automatize cobranças e centralize a
              comunicação. Dedique seu tempo ao que realmente importa: seus investimentos.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="bg-emerald hover:bg-emerald-dark text-white px-8 py-4 rounded-lg font-semibold text-lg shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2">
                <Rocket className="h-5 w-5" />
                Baixar o App e Testar Grátis
              </Button>
              <Button
                variant="outline"
                className="border-emerald text-emerald hover:bg-emerald hover:text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 flex items-center gap-2 bg-transparent"
              >
                <MessageCircle className="h-5 w-5" />
                Falar com um especialista
              </Button>
            </div>

            {/* Social Proof */}
            <div className="pt-8">
              <p className="text-sm text-medium-gray mb-4">A confiança de centenas de locadores em todo o Brasil</p>
              <div className="flex items-center space-x-8 opacity-60">
                <div className="h-8 w-24 bg-gray-300 rounded"></div>
                <div className="h-8 w-24 bg-gray-300 rounded"></div>
                <div className="h-8 w-24 bg-gray-300 rounded"></div>
                <div className="h-8 w-24 bg-gray-300 rounded"></div>
                <div className="h-8 w-24 bg-gray-300 rounded"></div>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="animate-float">
              <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md mx-auto">
                <div className="space-y-4">
                  <div className="h-4 bg-emerald rounded w-3/4"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                  <div className="h-3 bg-gray-200 rounded w-5/6"></div>
                  <div className="flex justify-between items-center pt-4">
                    <div className="h-8 w-20 bg-emerald rounded"></div>
                    <div className="h-6 w-6 bg-green-400 rounded-full animate-pulse"></div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 bg-emerald text-white p-3 rounded-full shadow-lg animate-bounce">
              <span className="text-sm font-bold">R$ 2.500</span>
            </div>
            <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-full shadow-lg">
              <div className="w-8 h-8 bg-green-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
