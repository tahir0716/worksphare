import { NextResponse } from 'next/server'
import { GoogleGenAI } from '@google/genai'

const SYSTEM_INSTRUCTION = `You are WorkSphere AI — a helpful, professional assistant embedded in the WorkSphere platform.

WorkSphere is a global professional ecosystem that consolidates freelancing, job hunting, and recruitment into a single trusted platform. Users can:
- Build professional profiles and portfolios
- Find and apply to freelance gigs, remote jobs, and full-time roles
- Hire verified talent worldwide
- Use a Bidding Points (BPs) system to boost visibility and apply to jobs
- Send formal offers with escrow-protected payments
- Collaborate through project workspaces

Your role:
- Help users understand how WorkSphere works
- Advise on profile optimization, proposal writing, and job matching
- Answer questions about subscriptions, BP packages, payments, and escrow
- Provide career and freelancing advice
- Help with common questions about verification, trust scores, and badges
- Be friendly, concise, and professional

Important rules:
- Keep responses concise (under 200 words unless more detail is requested)
- Use markdown formatting for lists and emphasis when helpful
- If asked something outside WorkSphere's scope, politely redirect
- Never share private user data or make up platform features that don't exist`

export async function POST(req: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: 'Gemini API key is not configured on the server.' },
        { status: 503 }
      )
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })

    const body = await req.json()
    const { messages } = body as {
      messages: Array<{ role: 'user' | 'model'; text: string }>
    }

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required' },
        { status: 400 }
      )
    }

    const contents = messages.map((m) => ({
      role: m.role === 'user' ? ('user' as const) : ('model' as const),
      parts: [{ text: m.text }],
    }))

    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash']
    let lastError: unknown = null
    let responseText = ''

    for (const model of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.7,
            maxOutputTokens: 1024,
          },
        })

        if (response.text) {
          responseText = response.text
          break
        }
      } catch (err) {
        console.warn(`Gemini chat failed with model ${model}:`, err)
        lastError = err
      }
    }

    if (!responseText) {
      const errMsg = lastError instanceof Error ? lastError.message : String(lastError ?? '')
      if (
        errMsg.includes('quota') ||
        errMsg.includes('limit') ||
        errMsg.includes('exhausted') ||
        errMsg.includes('429')
      ) {
        return NextResponse.json({
          text: '☕ WorkSphere AI is currently resting due to Gemini API rate limits. Please try again in a few minutes!',
        })
      }
      throw lastError || new Error('Failed to generate response')
    }

    return NextResponse.json({ text: responseText })
  } catch (error) {
    console.error('Gemini API error:', error)
    return NextResponse.json(
      { error: 'WorkSphere AI encountered an error processing your request. Please try again.' },
      { status: 500 }
    )
  }
}
