"use client"

import { useState, useEffect } from "react"
import { X, Cookie } from "lucide-react"
import { Button } from "@/components/ui/button"

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const hasAccepted = localStorage.getItem("cookies-accepted")
    if (!hasAccepted) {
      setIsVisible(true)
    }
  }, [])

  const acceptCookies = () => {
    localStorage.setItem("cookies-accepted", "true")
    setIsVisible(false)

    // Track cookie acceptance
    if ((window as any).trackEvent) {
      ;(window as any).trackEvent({
        event: "cookie_consent",
        category: "privacy",
        action: "accept_cookies",
        label: "banner",
      })
    }
  }

  const rejectCookies = () => {
    localStorage.setItem("cookies-accepted", "false")
    setIsVisible(false)

    // Track cookie rejection
    if ((window as any).trackEvent) {
      ;(window as any).trackEvent({
        event: "cookie_consent",
        category: "privacy",
        action: "reject_cookies",
        label: "banner",
      })
    }
  }

  if (!isVisible) return null

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 shadow-lg z-40 p-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3 flex-1">
          <Cookie className="w-6 h-6 text-emerald-600 mt-1 flex-shrink-0" />
          <div>
            <h4 className="font-semibold text-gray-900 mb-1">Utilizamos cookies</h4>
            <p className="text-sm text-gray-600">
              Usamos cookies para melhorar sua experiência, personalizar conteúdo e analisar nosso tráfego. Ao continuar
              navegando, você concorda com nossa{" "}
              <a href="#" className="text-emerald-600 hover:underline">
                política de privacidade
              </a>
              .
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 flex-shrink-0">
          <Button
            variant="outline"
            size="sm"
            onClick={rejectCookies}
            className="text-gray-600 border-gray-300 hover:bg-gray-50 bg-transparent"
          >
            Rejeitar
          </Button>
          <Button size="sm" onClick={acceptCookies} className="bg-emerald-600 hover:bg-emerald-700 text-white">
            Aceitar cookies
          </Button>
          <button onClick={rejectCookies} className="p-1 hover:bg-gray-100 rounded">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>
    </div>
  )
}
