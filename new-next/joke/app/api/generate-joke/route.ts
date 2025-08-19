import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@/lib/auth";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

export async function POST(req: Request) {
  try {
    const { topic } = await req.json();
    const session = await auth();
    if (!session) {
    return NextResponse.json({ error: "Not authorized" }, { status: 401 });
  }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const result = await model.generateContent(
      `Tell me a short funny joke about ${topic}. Keep it under 2 lines.`
    );

    const joke = result.response.text();

    return NextResponse.json({ joke });
  } catch (error) {
    console.error("Gemini error:", error);
    return NextResponse.json({ joke: "Failed to generate joke 😅" }, { status: 500 });
  }
}
