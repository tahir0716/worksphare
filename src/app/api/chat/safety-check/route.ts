import { NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';
import { mapSemanticViolation, warningForType } from '@/lib/messages/disintermediation';

const SYSTEM_INSTRUCTION = `You are WorkSphere Safety Scanner — an AI policy enforcement layer for a freelance marketplace with Stripe escrow.

Analyze INTENT to bypass the platform. Mentioning a brand or app name alone is NOT a violation.

FLAG (violation: true) — user is trying to leave WorkSphere or pay outside escrow:
- "Let's talk on whatsapp / whatsap / w@tsapp"
- "Contact me on telegram", "my discord is...", sharing phone/email to chat elsewhere
- "Pay me via venmo/paypal", bank transfer, wire, crypto wallet, pay outside WorkSphere
- Obfuscated or misspelled versions of the above WHEN the intent is clearly off-platform contact or payment

DO NOT FLAG (violation: false) — legitimate project or scope discussion on-platform:
- "I want you to make an application like WhatsApp"
- "Build a chat app similar to Telegram"
- "Design UI like Discord", "features like Slack"
- "Integrate PayPal/Stripe checkout into the website"
- Discussing third-party products as references, competitors, or technical requirements
- General product research, milestones, deliverables, or escrow-related project talk

When uncertain, prefer violation: false if the message reads as a client describing work they want done.

Respond ONLY with valid JSON:
{
  "violation": boolean,
  "type": "email" | "phone" | "external_handle" | "offline_payment" | "general" | null,
  "reason": "One sentence explaining what was detected",
  "confidence": 0-100
}`;

export async function POST(req: Request) {
  try {
    const { message, conversationContext } = await req.json();

    if (!message || typeof message !== 'string') {
      return NextResponse.json({ error: 'message is required' }, { status: 400 });
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ violation: false, skipped: true, reason: 'Semantic scan unavailable' });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt = `Analyze this outgoing WorkSphere chat message for disintermediation policy violations.

MESSAGE TO SCAN:
"${message}"

${conversationContext ? `RECENT CONTEXT:\n${conversationContext}` : ''}

Return JSON only.`;

    const modelsToTry = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];
    let parsed: {
      violation?: boolean;
      type?: string;
      reason?: string;
      confidence?: number;
    } | null = null;

    for (const model of modelsToTry) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.1,
            responseMimeType: 'application/json',
            maxOutputTokens: 256,
          },
        });

        if (response.text) {
          parsed = JSON.parse(response.text.trim());
          break;
        }
      } catch (err) {
        console.warn(`Safety check failed with ${model}:`, err);
      }
    }

    if (!parsed) {
      return NextResponse.json({ violation: false, skipped: true, reason: 'Semantic scan failed' });
    }

    if (!parsed.violation) {
      return NextResponse.json({
        violation: false,
        confidence: parsed.confidence ?? 0,
      });
    }

    const violationType = mapSemanticViolation(parsed.type);
    return NextResponse.json({
      violation: true,
      type: violationType,
      reason: parsed.reason || warningForType(violationType),
      warning: parsed.reason || warningForType(violationType),
      confidence: parsed.confidence ?? 80,
      detectedBy: 'semantic',
    });
  } catch (error) {
    console.error('Safety check error:', error);
    return NextResponse.json({ violation: false, skipped: true, reason: 'Safety scan error' });
  }
}
