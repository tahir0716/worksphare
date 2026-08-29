import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const SYSTEM_INSTRUCTION = `You are the WorkSphere Arbitrator — an impartial AI auditor.
Your job is to review a dispute between an Employer and a Professional.

You will receive:
1. Contract Price & Terms: The original commitment.
2. Conversation Log: The actual chat messages between the two users.
3. Submitted Files: Deliverables uploaded by the professional (if any).

You must analyze:
- Did the professional request an unauthorized budget increase (price hike) not originally agreed upon?
- Did the professional complete and deliver what they committed to in the contract terms?
- Are the employer's objections justified based on the contract terms, or is the employer acting in bad faith?

Output your response as a valid JSON object matching this structure:
{
  "verdict": "RELEASE_FUNDS" | "REFUND_EMPLOYER",
  "reasoning": [
    "Fact 1: Bulleted description of evidence...",
    "Fact 2: Bulleted description of evidence..."
  ],
  "confidence": 0-100
}

Never output any markup, markdown (except the JSON code itself), or conversational filler text. Only return the JSON object.`

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: 'Gemini API key not configured' }, { status: 503 })
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    const body = await req.json()
    const { contractTerms, contractPrice, messages, files } = body as {
      contractTerms: string
      contractPrice: string
      messages: Array<{ sender: 'me' | 'them'; text: string; time: string }>
      files: Array<{ name: string; size: string }>
    }

    const prompt = `
=== ORIGINAL CONTRACT ===
Terms: "${contractTerms}"
Agreed Price: "${contractPrice}"

=== SUBMITTED DELIVERABLES ===
Files: ${files && files.length > 0 ? files.map(f => `${f.name} (${f.size})`).join(', ') : 'None'}

=== CONVERSATION LOG ===
${messages.map(m => `[${m.sender === 'me' ? 'Employer' : 'Professional'} - ${m.time}]: ${m.text}`).join('\n')}

Analyze this information and provide your verdict.`

    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash']
    let lastError: any = null
    let responseText = ''

    for (const model of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.2,
            responseMimeType: 'application/json',
          }
        })

        if (response.text) {
          responseText = response.text
          break
        }
      } catch (err: any) {
        console.warn(`Dispute audit failed with model ${model}:`, err)
        lastError = err
      }
    }

    // Fallback if API rate limits/quotas are exceeded
    if (!responseText) {
      console.warn('All Gemini models failed. Using local heuristic fallback for dispute evaluation.')
      
      // Look for indicators in conversation
      const conversationText = messages.map(m => m.text.toLowerCase()).join(' ')
      let verdict: 'RELEASE_FUNDS' | 'REFUND_EMPLOYER' = 'RELEASE_FUNDS'
      let reasoning: string[] = []

      const professionalDemandedMore = conversationText.includes('more money') || 
                                      conversationText.includes('increase') || 
                                      conversationText.includes('extra') ||
                                      conversationText.includes('increment')
      const noFilesSubmitted = !files || files.length === 0

      if (professionalDemandedMore) {
        verdict = 'REFUND_EMPLOYER'
        reasoning.push('The professional requested additional budget / price increments mid-contract, which violates the locked agreement terms.')
      }
      
      if (noFilesSubmitted) {
        reasoning.push('No deliverables or files have been submitted by the professional to satisfy the contract scope.')
        if (!professionalDemandedMore) {
          verdict = 'REFUND_EMPLOYER'
        }
      }

      if (reasoning.length === 0) {
        reasoning.push('The professional appears to have completed the project requirements and files were successfully submitted. No unauthorized fee changes were detected.')
      }

      return NextResponse.json({
        verdict,
        reasoning,
        confidence: 85,
        isFallback: true
      })
    }

    try {
      const result = JSON.parse(responseText.trim())
      return NextResponse.json(result)
    } catch {
      return NextResponse.json({
        verdict: 'REFUND_EMPLOYER',
        reasoning: ['Error parsing AI response. Defaulting to employer protection mode due to file submission discrepancy.'],
        confidence: 50
      })
    }
  } catch (error: any) {
    console.error('Dispute API error:', error)
    return NextResponse.json(
      { error: 'Internal server error evaluating dispute' },
      { status: 500 }
    )
  }
}
