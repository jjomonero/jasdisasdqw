import { Home, Key, Instagram, Linkedin, Youtube } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-graphite-intense text-white py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo e Missão */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Home className="h-8 w-8 text-emerald" />
                <Key className="h-4 w-4 text-emerald absolute -bottom-1 -right-1" />
              </div>
              <span className="text-2xl font-bold">Alugow</span>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Automatizamos a gestão de aluguéis para que você foque no que realmente importa: seus investimentos.
            </p>
          </div>

          {/* Produto */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Produto</h3>
            <ul className="space-y-2">
              <li>
                <a href="#solucao" className="text-gray-300 hover:text-emerald transition-colors">
                  Solução
                </a>
              </li>
              <li>
                <a href="#funcionalidades" className="text-gray-300 hover:text-emerald transition-colors">
                  Funcionalidades
                </a>
              </li>
              <li>
                <a href="#precos" className="text-gray-300 hover:text-emerald transition-colors">
                  Preços
                </a>
              </li>
              <li>
                <a href="/seguranca" className="text-gray-300 hover:text-emerald transition-colors">
                  Segurança
                </a>
              </li>
            </ul>
          </div>

          {/* Recursos */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Recursos</h3>
            <ul className="space-y-2">
              <li>
                <a href="/blog" className="text-gray-300 hover:text-emerald transition-colors">
                  Blog
                </a>
              </li>
              <li>
                <a href="/guias" className="text-gray-300 hover:text-emerald transition-colors">
                  Guias para Locadores
                </a>
              </li>
              <li>
                <a href="/contato" className="text-gray-300 hover:text-emerald transition-colors">
                  Contato
                </a>
              </li>
              <li>
                <a href="/faq" className="text-gray-300 hover:text-emerald transition-colors">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Social e Apps */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Social</h3>
            <div className="flex space-x-4 mb-6">
              <a href="#" className="text-gray-300 hover:text-emerald transition-colors">
                <Instagram className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-emerald transition-colors">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-emerald transition-colors">
                <Youtube className="h-6 w-6" />
              </a>
            </div>

            <div>
              <p className="text-sm text-gray-300 mb-3">Baixe o app:</p>
              <div className="space-y-2">
                <div className="h-10 w-32 bg-gray-700 rounded flex items-center justify-center text-xs">App Store</div>
                <div className="h-10 w-32 bg-gray-700 rounded flex items-center justify-center text-xs">
                  Google Play
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; 2024 Alugow. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
