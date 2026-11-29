import Groq from "groq-sdk";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    if (!process.env.GROQ_API_KEY) {
      throw new Error("GROQ_API_KEY is missing from .env.local");
    }

    const { title, category } = await request.json();

    if (!title?.trim()) {
      return NextResponse.json(
        { success: false, msg: "Please enter a blog title" },
        { status: 400 }
      );
    }

    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });

    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a professional blog writer. Generate detailed, engaging blog posts using clean HTML. Use h2, h3, p, strong, ul and li tags where appropriate. Do not use Markdown code fences.",
        },
        {
          role: "user",
          content: `Write a detailed and engaging blog post about "${title}" in the "${category}" category. Include an introduction, informative sections, and a conclusion.`,
        },
      ],
      model: "openai/gpt-oss-120b",
      temperature: 0.7,
      max_completion_tokens: 3000,
    });

    const description =
      completion.choices[0]?.message?.content || "";

    return NextResponse.json({
      success: true,
      description,
    });
  } catch (error) {
    console.error("Groq API Error:", error);

    return NextResponse.json(
      {
        success: false,
        msg: error.message || "Failed to generate description",
      },
      { status: 500 }
    );
  }
}