import OpenAI from "openai";

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

const SYSTEM_PROMPT =
  "You are ChatAI, a helpful, concise assistant inside a mobile chat app. Reply in plain text without markdown headings.";

const MODEL = "gpt-4o-mini";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: IncomingMessage[] };

    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return Response.json(
        { error: "messages must be a non-empty array" },
        { status: 400 }
      );
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("/api/chat: OPENAI_API_KEY is not set");
      return Response.json(
        { error: "Server is missing OPENAI_API_KEY" },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const completion = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...body.messages.map((m) => ({ role: m.role, content: m.content })),
      ],
    });

    const content = completion.choices[0]?.message?.content?.trim();
    if (!content) {
      return Response.json(
        { error: "Empty response from model" },
        { status: 502 }
      );
    }

    return Response.json({
      message: {
        role: "assistant" as const,
        content,
      },
    });
  } catch (error) {
    console.error("/api/chat error:", error);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
