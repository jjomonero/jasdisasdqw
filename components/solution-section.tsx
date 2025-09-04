"use client"

import { useEffect, useRef, useState } from "react"

export function SolutionSection() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([])
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const stepIndex = Number.parseInt(entry.target.getAttribute("data-step") || "0")
            setVisibleSteps((prev) => [...prev, stepIndex])
          }
        })
      },
      { threshold: 0.5 },
    )

    const steps = sectionRef.current?.querySelectorAll("[data-step]")
    steps?.forEach((step) => observer.observe(step))

    return () => observer.disconnect()
  }, [])

  const steps = [
    {
      number: "1",
      title: "Centralize Tudo em Minutos",
      description:
        "Cadastre seus imóveis e inquilinos com nosso formulário inteligente. Importe dados e faça o upload de documentos em massa.",
    },
    {
      number: "2",
      title: "Contratos com Validade Jurídica",
      description:
        "Use nossos modelos de contrato ou crie o seu. Envie para assinatura digital via WhatsApp com apenas um clique.",
    },
    {
      number: "3",
      title: "Piloto Automático Financeiro",
      description:
        "O sistema gera e envia as cobranças, notifica sobre vencimentos e registra os pagamentos. Seu trabalho é apenas acompanhar o dashboard.",
    },
  ]

  return (
    <section id="como-funciona" className="py-20 px-4 bg-ice" ref={sectionRef}>
      <div className="container mx-auto max-w-4xl">
        <h2 className="text-4xl font-bold text-center text-graphite mb-16">
          Gestão, Eficiência e Qualidade. Nosso Processo.
        </h2>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gray-200">
            
            {/*
            <div
              className="w-full bg-emerald transition-all duration-1000 ease-out h-auto"
              style={{ height: `${(visibleSteps.length / steps.length) * 100}%` }}
            /> 
            */}
          </div>

          {steps.map((step, index) => (
            <div
              key={index}
              data-step={index}
              className={`relative flex items-center mb-16 ${index % 2 === 0 ? "flex-row" : "flex-row-reverse"}`}
            >
              {/* Content */}
              <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                <div
                  className={`transform transition-all duration-700 ${
                    visibleSteps.includes(index)
                      ? "translate-x-0 opacity-100"
                      : index % 2 === 0
                        ? "translate-x-8 opacity-0"
                        : "-translate-x-8 opacity-0"
                  }`}
                >
                  <h3 className="text-2xl font-semibold text-graphite mb-4">{step.title}</h3>
                  <p className="text-medium-gray leading-relaxed">{step.description}</p>
                </div>
              </div>

              {/* Circle */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-white transition-all duration-500 ${
                    visibleSteps.includes(index) ? "bg-emerald scale-110" : "bg-gray-400"
                  }`}
                >
                  {step.number}
                </div>
              </div>

              {/* Spacer */}
              <div className="w-5/12"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
