"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Star, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TestimonialsSection() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const testimonials = [
    {
      name: "Joana S.",
      city: "Curitiba-PR",
      text: "O Alugow me devolveu minhas noites de sono. Antes, eu passava dias organizando pagamentos. Hoje, o aplicativo faz tudo.",
      avatar: "/professional-woman-smiling.png",
    },
    {
      name: "Carlos M.",
      city: "São Paulo-SP",
      text: "Automatizei 100% das minhas cobranças. Meus inquilinos recebem tudo no WhatsApp e eu só acompanho pelo dashboard. Fantástico!",
      avatar: "/professional-man-smiling.png",
    },
    {
      name: "Ana P.",
      city: "Rio de Janeiro-RJ",
      text: "Tenho 15 imóveis e consegui reduzir minha inadimplência em 80%. O sistema de lembretes automáticos é perfeito.",
      avatar: "/confident-business-woman.png",
    },
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [testimonials.length])

  const nextTestimonial = () => {
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section className="py-20 px-4 bg-ice">
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center text-graphite mb-16">O que nossos clientes dizem</h2>

        <div className="relative">
          <Card className="shadow-xl">
            <CardContent className="p-12 text-center">
              <div className="mb-8">
                <img
                  src={testimonials[currentTestimonial].avatar || "/placeholder.svg"}
                  alt={testimonials[currentTestimonial].name}
                  className="w-20 h-20 rounded-full mx-auto mb-4"
                />
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              <blockquote className="text-xl text-graphite leading-relaxed mb-8 italic">
                "{testimonials[currentTestimonial].text}"
              </blockquote>

              <div className="text-emerald font-semibold">
                {testimonials[currentTestimonial].name}, {testimonials[currentTestimonial].city}
              </div>
            </CardContent>
          </Card>

          {/* Navigation */}
          <Button
            variant="outline"
            size="icon"
            onClick={prevTestimonial}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 rounded-full bg-transparent"
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={nextTestimonial}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 rounded-full bg-transparent"
          >
            <ChevronRight className="h-4 w-4" />
          </Button>

          {/* Dots */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentTestimonial(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentTestimonial ? "bg-emerald" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
