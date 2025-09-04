"use client"

import { useState } from "react"
import { Play, Star, Users, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LeadCaptureModal } from "./lead-capture-modal"

export function EnhancedHeroSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isVideoPlaying, setIsVideoPlaying] = useState(false)

  const handleCTAClick = (source: string) => {
    setIsModalOpen(true)

    // Track CTA click
    if ((window as any).trackEvent) {
      ;(window as any).trackEvent({
        event: "cta_click",
        category: "conversion",
        action: "hero_cta_click",
        label: source,
      })
    }
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-white to-emerald-50 overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-emerald-100 rounded-full opacity-20 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-emerald-200 rounded-full opacity-15 animate-float-delayed"></div>
        <div className="absolute top-1/2 left-1/4 w-32 h-32 bg-emerald-300 rounded-full opacity-10 animate-pulse"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            {/* Social Proof Badge */}
            <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="w-4 h-4 fill-current" />
              <span>Mais de 10.000 proprietários confiam no Alugow</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
              Gerencie seus aluguéis de forma{" "}
              <span className="text-emerald-600 relative">
                inteligente
                <svg className="absolute -bottom-2 left-0 w-full h-3" viewBox="0 0 200 12" fill="none">
                  <path d="M2 10C60 2 140 2 198 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            <p className="text-xl text-gray-600 mb-8 max-w-2xl">
              Automatize contratos, cobranças e comunicação. Transforme a gestão de imóveis em uma experiência simples e
              lucrativa.
            </p>

            {/* Stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-8 mb-8">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp className="w-5 h-5 text-emerald-600" />
                  <span className="text-2xl font-bold text-gray-900">95%</span>
                </div>
                <p className="text-sm text-gray-600">Redução de inadimplência</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Users className="w-5 h-5 text-emerald-600" />
                  <span className="text-2xl font-bold text-gray-900">10k+</span>
                </div>
                <p className="text-sm text-gray-600">Proprietários ativos</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-5 h-5 text-emerald-600 fill-current" />
                  <span className="text-2xl font-bold text-gray-900">4.9</span>
                </div>
                <p className="text-sm text-gray-600">Avaliação média</p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                onClick={() => handleCTAClick("hero_primary")}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Começar gratuitamente
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={() => setIsVideoPlaying(true)}
                className="border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                <Play className="w-5 h-5 mr-2" />
                Ver demonstração
              </Button>
            </div>

            {/* Trust indicators */}
            <p className="text-sm text-gray-500 mt-6">
              ✓ Sem compromisso • ✓ Configuração em 5 minutos • ✓ Suporte especializado
            </p>
          </div>

          {/* Right Column - Visual */}
          <div className="relative">
            {/* Main dashboard mockup */}
            <div className="relative bg-white rounded-2xl shadow-2xl p-6 transform rotate-3 hover:rotate-0 transition-transform duration-500">
              <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-xl p-6 text-white">
                <h3 className="text-lg font-semibold mb-4">Dashboard Alugow</h3>
                <div className="space-y-3">
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Receita este mês</span>
                      <span className="font-bold">R$ 45.280</span>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Imóveis ativos</span>
                      <span className="font-bold">23</span>
                    </div>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Taxa de ocupação</span>
                      <span className="font-bold">96%</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 bg-white rounded-xl shadow-lg p-4 animate-bounce">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm font-medium">Pagamento recebido</span>
              </div>
            </div>

            <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 animate-pulse">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm font-medium">Contrato assinado</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal */}
      {isVideoPlaying && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-2xl max-w-4xl w-full aspect-video">
            <button
              onClick={() => setIsVideoPlaying(false)}
              className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="w-full h-full bg-gray-900 rounded-2xl flex items-center justify-center">
              <div className="text-center text-white">
                <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Vídeo de demonstração</p>
                <p className="text-sm opacity-75">Em breve disponível</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <LeadCaptureModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} source="hero_section" />
    </section>
  )
}
