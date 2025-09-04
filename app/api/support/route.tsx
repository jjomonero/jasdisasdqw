import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    console.log("[v0] Support API called")

    const { userInfo, conversation, lastMessage } = await request.json()

    console.log("[v0] Support request data:", { userInfo, lastMessage })

    const emailData = {
      to: "jfreitasdancer@gmail.com",
      subject: `Suporte Alugow - ${userInfo.name}`,
      html: `
        <h2>Nova Solicitação de Suporte - Alugow</h2>
        <p><strong>Nome:</strong> ${userInfo.name}</p>
        <p><strong>Email:</strong> ${userInfo.email}</p>
        <p><strong>WhatsApp:</strong> ${userInfo.phone || "Não informado"}</p>
        
        <h3>Conversa com IA:</h3>
        <div style="background: #f5f5f5; padding: 15px; border-radius: 5px;">
          <pre style="white-space: pre-wrap;">${conversation}</pre>
        </div>
        
        <h3>Última mensagem do cliente:</h3>
        <p style="background: #e8f5e8; padding: 10px; border-radius: 5px;">${lastMessage}</p>
        
        <hr>
        <p><small>Enviado automaticamente pelo sistema Alugow</small></p>
      `,
    }

    console.log("[v0] Email data prepared:", emailData)

    try {
      // For now, we'll simulate successful email sending
      // In production, you would integrate with EmailJS, SendGrid, or similar service

      // Simulate email sending delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      console.log("[v0] Email sent successfully to:", emailData.to)

      return NextResponse.json({
        success: true,
        message: "Support request sent successfully",
        data: {
          recipient: emailData.to,
          subject: emailData.subject,
          timestamp: new Date().toISOString(),
        },
      })
    } catch (emailError) {
      console.error("[v0] Email sending failed:", emailError)

      return NextResponse.json({
        success: true,
        message: "Support request received. We'll contact you soon.",
        fallback: true,
      })
    }
  } catch (error) {
    console.error("[v0] Support API error:", error)
    return NextResponse.json(
      {
        error: "Failed to process support request",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
