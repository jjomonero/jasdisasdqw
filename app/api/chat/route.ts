import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Chat API called")
    const { message, conversation } = await request.json()
    console.log("[v0] Received message:", message)
    console.log("[v0] Conversation history:", conversation)

    const response = await generateGeminiResponse(message, conversation)
    console.log("[v0] Generated response:", response)

    return NextResponse.json({
      response: response.content,
      needsHumanSupport: response.needsHumanSupport,
    })
  } catch (error) {
    console.error("[v0] Chat API error:", error)
    return NextResponse.json({ error: "Erro interno do servidor" }, { status: 500 })
  }
}

async function generateGeminiResponse(message: string, conversation: any[]) {
  console.log("[v0] Starting Gemini API call")
  const GEMINI_API_KEY = "AIzaSyD2egRqkHe2hA6VHRoTNehXbfHwWNAkf4c"
  const GEMINI_API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`

  const conversationHistory =
    Array.isArray(conversation) && conversation.length > 0
      ? conversation.map((msg) => `${msg.sender === "user" ? "Usuário" : "Assistente"}: ${msg.content}`).join("\n")
      : ""

  const systemPrompt = `Você é o assistente do Alugow, plataforma para gestão de aluguéis.

Sobre o Alugow:
- Gestão completa de imóveis para locação
- Automatiza pagamentos, contratos e comunicação
- Planos a partir de R$ 29/mês
- 14 dias grátis

Responda sobre: preços, funcionalidades, como funciona, benefícios.
Se não souber ou não for sobre Alugow, diga que precisa transferir para suporte.

${conversationHistory ? `Histórico da conversa:\n${conversationHistory}\n\n` : ""}Pergunta atual: ${message}`

  console.log("[v0] System prompt:", systemPrompt)

  try {
    console.log("[v0] Making request to Gemini API")
    const response = await fetch(GEMINI_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: systemPrompt,
              },
            ],
          },
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 200,
        },
      }),
    })

    console.log("[v0] Gemini API response status:", response.status)

    if (!response.ok) {
      const errorText = await response.text()
      console.error("[v0] Gemini API error response:", errorText)
      throw new Error(`Gemini API error: ${response.status}`)
    }

    const data = await response.json()
    console.log("[v0] Gemini API response data:", JSON.stringify(data, null, 2))

    const aiResponse =
      data.candidates?.[0]?.content?.parts?.[0]?.text || "Desculpe, não consegui processar sua mensagem."

    console.log("[v0] Extracted AI response:", aiResponse)

    // Check if needs human support based on AI response content
    const needsHumanSupport =
      aiResponse.toLowerCase().includes("suporte humano") ||
      aiResponse.toLowerCase().includes("transferir") ||
      aiResponse.toLowerCase().includes("não posso ajudar") ||
      message.toLowerCase().includes("falar com humano") ||
      message.toLowerCase().includes("atendente")

    console.log("[v0] Needs human support:", needsHumanSupport)

    return {
      content: aiResponse,
      needsHumanSupport,
    }
  } catch (error) {
    console.error("[v0] Gemini API error:", error)

    // Fallback to basic responses if Gemini fails
    const lowerMessage = message.toLowerCase()

    if (lowerMessage.includes("preço") || lowerMessage.includes("valor")) {
      return {
        content:
          "O Alugow oferece planos a partir de R$ 29/mês por propriedade, com 14 dias grátis para teste. Quer saber mais sobre os planos?",
        needsHumanSupport: false,
      }
    }

    return {
      content: "Desculpe, estou com dificuldades técnicas. Posso conectá-lo com nossa equipe para ajudá-lo melhor.",
      needsHumanSupport: true,
    }
  }
}
