import { MessageCircle } from "lucide-react"

export function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button className="bg-emerald hover:bg-emerald-dark text-white p-4 rounded-full shadow-2xl animate-pulse-green transition-all duration-300 group">
        <MessageCircle className="h-6 w-6" />
        <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-graphite text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
          Fale Conosco
        </div>
      </button>
    </div>
  )
}
