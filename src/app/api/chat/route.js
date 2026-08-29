import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

// Next.js automatically pulls GEMINI_API_KEY from your secret .env.local file
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function POST(request) {
  try {
    // 1. Grab the user's message from the incoming frontend request
    const body = await request.json();
    const userMessage =
      body.userMessage ||
      body.messages?.[body.messages.length - 1]?.text;

    if (!userMessage) {
      return NextResponse.json({ error: "No message provided" }, { status: 400 });
    }

    // 2. Call the modern, fast Gemini model
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: userMessage,
    });

    // 3. Send the AI text back to your frontend interface
    return NextResponse.json({ reply: response.text });

  } catch (error) {
    // This logs the real, deep error code to your terminal/VS Code console window
    console.error("DETAILED GEMINI ERROR:", error);
    
    return NextResponse.json(
      { error: "WorkSphere AI encountered an error processing your request." }, 
      { status: 500 }
    );
  }
}