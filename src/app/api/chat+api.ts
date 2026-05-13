type IncomingMessage = {
  role: 'user' | 'assistant';
  content: string;
};

const DUMMY_REPLIES = [
  "That's an interesting point — tell me more.",
  "Here's a thought: have you considered approaching it from a different angle?",
  'I think I follow. Let me know if you want me to expand on any part.',
  'Good question. The short answer is yes, with a few caveats.',
  'Sure — I can help with that. What context would you like me to assume?',
];

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: IncomingMessage[] };

    if (!Array.isArray(body.messages) || body.messages.length === 0) {
      return Response.json(
        { error: 'messages must be a non-empty array' },
        { status: 400 },
      );
    }

    const reply =
      DUMMY_REPLIES[Math.floor(Math.random() * DUMMY_REPLIES.length)];

    return Response.json({
      message: {
        role: 'assistant' as const,
        content: reply,
      },
    });
  } catch (error) {
    console.error('/api/chat error:', error);
    return Response.json({ error: 'Internal server error' }, { status: 500 });
  }
}
