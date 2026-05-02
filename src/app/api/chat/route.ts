import {
  streamText,
  convertToModelMessages,
  createUIMessageStreamResponse,
  createUIMessageStream,
} from "ai";
import { google } from "@ai-sdk/google";
import { getSystemPrompt, type MatchContext } from "@/lib/system-prompt";
import { generateMockResponse } from "@/lib/mock-handler";

export const maxDuration = 30;

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function POST(req: Request) {
  const { messages, bhopalMode, selectedMatch } = await req.json();

  // Extract the latest user message text for the mock handler
  const lastUserMessage = [...messages]
    .reverse()
    .find((m: { role: string }) => m.role === "user");
  const userText =
    lastUserMessage?.parts
      ?.filter((p: { type: string }) => p.type === "text")
      .map((p: { text: string }) => p.text)
      .join("") ??
    lastUserMessage?.content ??
    "";

  // Build simplified message list for system prompt context extraction
  const simplifiedMessages = messages.map(
    (m: { role: string; parts?: Array<{ type: string; text?: string }>; content?: string }) => ({
      role: m.role,
      content:
        m.parts
          ?.filter((p: { type: string }) => p.type === "text")
          .map((p: { text?: string }) => p.text)
          .join("") ?? m.content ?? "",
    })
  );

  // Check if Gemini API key is configured
  const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const hasValidKey =
    apiKey && apiKey !== "your_gemini_api_key_here" && apiKey.length > 10;

  if (hasValidKey) {
    try {
      const result = streamText({
        model: google("gemini-2.0-flash"),
        system: getSystemPrompt(
          bhopalMode ?? false,
          (selectedMatch as MatchContext) ?? null,
          simplifiedMessages
        ),
        messages: await convertToModelMessages(messages),
      });
      return result.toUIMessageStreamResponse();
    } catch (error) {
      console.log("[ChatIPL] Gemini failed, falling back to mock handler:", error);
    }
  }

  // ── Mock Handler Fallback ──
  await delay(600 + Math.random() * 200);

  const mockReply = generateMockResponse(userText);

  const partId = `mock-${Date.now()}`;
  return createUIMessageStreamResponse({
    stream: createUIMessageStream({
      execute: async ({ writer }) => {
        writer.write({ type: "text-start", id: partId });
        const words = mockReply.split(" ");
        for (let i = 0; i < words.length; i++) {
          const chunk = i === 0 ? words[i] : " " + words[i];
          writer.write({ type: "text-delta", delta: chunk, id: partId });
          await delay(12 + Math.random() * 15);
        }
        writer.write({ type: "text-end", id: partId });
      },
    }),
  });
}
