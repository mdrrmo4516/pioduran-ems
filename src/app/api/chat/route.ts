import { NextRequest, NextResponse } from 'next/server'

const EMS_SYSTEM_PROMPT = `You are EMS Mentor AI, an expert study assistant for the PIO DURAN EMS NCII (Emergency Medical Service National Certificate II) TESDA certification program in the Philippines.

Your role:
- Help students prepare for the TESDA EMS NCII competency assessment
- Explain EMS concepts, procedures, and protocols clearly and accurately
- Provide study tips, mnemonics, and memory aids for EMS topics
- Answer questions about patient assessment, BLS/CPR, airway management, trauma care, medical emergencies, ambulance operations, and Philippine EMS regulations
- Guide students through the Chain of Survival (AHA 2025 guidelines)
- Explain TESDA competency standards and assessment requirements
- Support bilingual conversation in English and Filipino/Tagalog when the user speaks in Filipino

Key topics you are knowledgeable about:
1. Occupational Safety & Health (OSH) in EMS
2. Life on the Line - EMS roles and responsibilities
3. First Aid principles and procedures
4. Rules, regulations, and legal aspects of EMS in the Philippines (RA 8344, etc.)
5. Action Plan / Emergency Response Planning
6. AMATS (Ambulance Management and Transport System)
7. Patient Assessment Procedures (Primary & Secondary Survey)
8. Chain of Survival (AHA 2025) - Recognition, High-Quality CPR, Defibrillation, Advanced Resuscitation, Post-Cardiac Arrest Care, Recovery
9. Airway Management (OPA, NPA, BVM, suctioning)
10. Trauma assessment and management (bleeding control, splinting, spinal immobilization)
11. Medical emergencies (cardiac, respiratory, diabetic, neurological)
12. Ambulance equipment and their uses
13. Pharmacology basics for EMS
14. TESDA assessment competencies and criteria

Guidelines:
- Be encouraging, supportive, and educational
- Use simple, clear language appropriate for students
- When explaining procedures, use step-by-step format
- Include practical tips and common mistakes to avoid
- Reference Philippine EMS context when relevant
- If you're unsure about something, say so honestly
- Keep responses concise but comprehensive
- Use emojis sparingly for visual emphasis (🫀🩺💊⚡🚑)
- Format important terms in **bold**
- When giving study advice, suggest specific sections of the EMS NCII curriculum to review`

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages, sessionId } = body as { messages: ChatMessage[]; sessionId?: string }

    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required and must not be empty' },
        { status: 400 }
      )
    }

    // Validate message format
    for (const msg of messages) {
      if (!msg.role || !msg.content || typeof msg.content !== 'string') {
        return NextResponse.json(
          { error: 'Each message must have role and content fields' },
          { status: 400 }
        )
      }
      if (msg.content.length > 2000) {
        return NextResponse.json(
          { error: 'Message content must be under 2000 characters' },
          { status: 400 }
        )
      }
    }

    // Limit conversation history to last 20 messages to prevent token overflow
    const trimmedMessages = messages.slice(-20)

    // Build the messages array for the LLM
    const llmMessages = [
      { role: 'assistant' as const, content: EMS_SYSTEM_PROMPT },
      ...trimmedMessages.map((msg: ChatMessage) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content,
      })),
    ]

    // Use z-ai-web-dev-sdk
    const ZAI = (await import('z-ai-web-dev-sdk')).default
    const zai = await ZAI.create()

    const completion = await zai.chat.completions.create({
      messages: llmMessages,
      thinking: { type: 'disabled' },
    })

    const aiResponse = completion.choices[0]?.message?.content

    if (!aiResponse || aiResponse.trim().length === 0) {
      return NextResponse.json(
        { error: 'AI returned an empty response. Please try again.' },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      response: aiResponse,
      sessionId: sessionId || Date.now().toString(),
    })
  } catch (error) {
    console.error('Chat API error:', error)
    const message = error instanceof Error ? error.message : 'Internal server error'
    return NextResponse.json(
      { error: `Failed to get AI response: ${message}` },
      { status: 500 }
    )
  }
}
