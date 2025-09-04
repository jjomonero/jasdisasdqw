"use client"

import { useState, useRef, useEffect } from "react"
import { MessageCircle, X, Send, Bot, User, Mail } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Message {
  id: string
  content: string
  sender: "user" | "ai"
  timestamp: Date
}

interface UserInfo {
  name: string
  email: string
  phone: string
}

export function AIChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Olá! Sou o assistente virtual do Alugow powered by Gemini AI. Como posso ajudá-lo hoje? Posso esclarecer dúvidas sobre nossa plataforma de gestão de aluguéis.",
      sender: "ai",
      timestamp: new Date(),
    },
  ])
  const [inputMessage, setInputMessage] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showUserForm, setShowUserForm] = useState(false)
  const [userInfo, setUserInfo] = useState<UserInfo>({ name: "", email: "", phone: "" })
  const [needsHumanSupport, setNeedsHumanSupport] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const currentMessage = inputMessage
    setInputMessage("")
    setIsLoading(true)

    try {
      console.log("[v0] Calling Gemini AI API with message:", currentMessage)

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          message: currentMessage,
          conversationHistory: messages.slice(-5), // Send last 5 messages for context
        }),
      })

      if (!response.ok) {
        throw new Error(`API Error: ${response.status}`)
      }

      const data = await response.json()
      console.log("[v0] Gemini AI response:", data)

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response || "Desculpe, não consegui processar sua mensagem. Tente novamente.",
        sender: "ai",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, aiMessage])

      // Check if AI suggests human support
      if (
        data.needsHumanSupport ||
        data.response?.toLowerCase().includes("suporte humano") ||
        data.response?.toLowerCase().includes("especialista")
      ) {
        setNeedsHumanSupport(true)
        setShowUserForm(true)
      }
    } catch (error) {
      console.error("[v0] Error calling Gemini AI:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        content:
          "Desculpe, ocorreu um erro ao processar sua mensagem. Vou conectá-lo com nosso suporte humano para melhor atendimento.",
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
      setNeedsHumanSupport(true)
      setShowUserForm(true)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSendToSupport = async () => {
    if (!userInfo.name || !userInfo.email) return

    const conversationText = messages
      .map((msg) => `${msg.sender === "user" ? "Cliente" : "IA"}: ${msg.content}`)
      .join("\n\n")

    try {
      const response = await fetch("/api/support", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userInfo,
          conversation: conversationText,
          lastMessage: messages[messages.length - 1]?.content || "N/A",
        }),
      })

      if (response.ok) {
        const confirmMessage: Message = {
          id: Date.now().toString(),
          content: `Perfeito, ${userInfo.name}! Suas informações foram enviadas para nossa equipe de suporte. Entraremos em contato via email (${userInfo.email}) ou WhatsApp (${userInfo.phone}) em até 2 horas úteis.`,
          sender: "ai",
          timestamp: new Date(),
        }
        setMessages((prev) => [...prev, confirmMessage])
      } else {
        throw new Error("Failed to send support request")
      }
    } catch (error) {
      console.error("[v0] Error sending to support:", error)
      const errorMessage: Message = {
        id: Date.now().toString(),
        content:
          "Houve um problema ao enviar sua solicitação. Por favor, entre em contato diretamente pelo email jfreitasdancer@gmail.com",
        sender: "ai",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }

    setShowUserForm(false)
    setNeedsHumanSupport(false)
  }

  return (
    <>
      {/* Chat Button */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-full shadow-2xl transition-all duration-300 group animate-pulse"
        >
          <MessageCircle className="h-6 w-6" />
          <div className="absolute bottom-full right-0 mb-2 px-3 py-1 bg-gray-900 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
            Chat com IA - Fale Conosco
          </div>
        </button>
      </div>

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[500px] bg-white rounded-2xl shadow-2xl border z-50 flex flex-col">
          {/* Header */}
          <div className="bg-emerald-600 text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Bot className="h-6 w-6" />
              <div>
                <h3 className="font-semibold">Assistente Alugow</h3>
                <p className="text-xs opacity-90">Powered by Gemini AI</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-1 hover:bg-emerald-700 rounded">
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.sender === "user" ? "bg-emerald-600 text-white" : "bg-gray-100 text-gray-900"
                  }`}
                >
                  <div className="flex items-start space-x-2">
                    {message.sender === "ai" && <Bot className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    {message.sender === "user" && <User className="h-4 w-4 mt-0.5 flex-shrink-0" />}
                    <p className="text-sm leading-relaxed">{message.content}</p>
                  </div>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 p-3 rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-4 w-4" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.1s" }}
                      ></div>
                      <div
                        className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                        style={{ animationDelay: "0.2s" }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* User Info Form */}
          {showUserForm && (
            <div className="p-4 border-t bg-gray-50">
              <h4 className="font-semibold text-sm mb-3">Para conectá-lo com nosso suporte:</h4>
              <div className="space-y-2">
                <input
                  type="text"
                  placeholder="Seu nome completo"
                  value={userInfo.name}
                  onChange={(e) => setUserInfo((prev) => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
                <input
                  type="email"
                  placeholder="Seu email"
                  value={userInfo.email}
                  onChange={(e) => setUserInfo((prev) => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
                <input
                  type="tel"
                  placeholder="WhatsApp (opcional)"
                  value={userInfo.phone}
                  onChange={(e) => setUserInfo((prev) => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
                <Button
                  onClick={handleSendToSupport}
                  disabled={!userInfo.name || !userInfo.email}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm"
                >
                  <Mail className="h-4 w-4 mr-2" />
                  Enviar para Suporte
                </Button>
              </div>
            </div>
          )}

          {/* Input */}
          {!showUserForm && (
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  placeholder="Digite sua mensagem..."
                  className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"
                  disabled={isLoading}
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={isLoading || !inputMessage.trim()}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </>
  )
}
