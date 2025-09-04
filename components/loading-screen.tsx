"use client"

import { useState, useEffect } from "react"
import { Dot, DotSquare, Home, Key } from "lucide-react"
import Image from "next/image"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer)
          setTimeout(() => setIsLoading(false), 500)
          return 100
        }
        return prev + 2
      })
    }, 50)

    return () => clearInterval(timer)
  }, [])

  if (!isLoading) return null

  return (
    <div className="fixed inset-0 bg-white z-50 flex items-center justify-center">
      <div className="text-center">
        <div className="flex items-center justify-center mb-8">
          <div className="relative">
            <Image src="/alugow-logo.svg" width={220} height={220} alt="Alugow Logo" className="text-emerald-600 animate-pulse" />
            <Dot className="w-16 h-16 text-emerald-800 absolute -bottom-1 -right-1 animate-bounce" />
          </div>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Alugow</h2>

        <div className="w-64 h-2 bg-gray-200 rounded-full overflow-hidden mb-4">
          <div
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="text-gray-600 text-sm">Carregando sua experiência...</p>
      </div>
    </div>
  )
}
