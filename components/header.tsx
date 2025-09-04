"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Home, Key } from "lucide-react"
import Image from "next/image"

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 opacity-100 ${
        isScrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-0">
          <div className="relative">
            <Image src="/alugow-logo.svg" width={80} height={80} alt="Alugow Logo" />
          </div>
          <span className="text-2xl font-bold text-graphite">Alugow</span>
        </div>

        {/* Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#solucao" className="text-graphite hover:text-emerald transition-colors">
            Solução
          </a>
          <a href="#como-funciona" className="text-graphite hover:text-emerald transition-colors">
            Como Funciona
          </a>
          <a href="#beneficios" className="text-graphite hover:text-emerald transition-colors">
            Benefícios
          </a>
          <a href="#precos" className="text-graphite hover:text-emerald transition-colors">
            Preços
          </a>
        </nav>

        {/* CTAs */}
        <div className="flex items-center space-x-4">
          <Button variant="ghost" className="text-graphite hover:text-emerald">
            Login
          </Button>
          <Button className="bg-emerald hover:bg-emerald-dark text-white px-6 py-2 rounded-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300">
            Criar Conta Grátis
          </Button>
        </div>
      </div>
    </header>
  )
}
