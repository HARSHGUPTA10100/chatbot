import { StreamingTextResponse } from "ai";
import { Ollama } from "@langchain/ollama";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const prompt = body.messages?.[0]?.content || "Hello!";

    // Ollama instance
    const ollama = new Ollama({
      baseUrl: "http://127.0.0.1:11434", // Ollama server must be running
      model: "mistral",
      temperature: 0.7,  
       // optional
      // optional
    });

    // Use stream method safely
    const stream = await ollama.stream(prompt);
    if (!stream) throw new Error("No stream returned from Ollama");

    return new StreamingTextResponse(stream);

  } catch (err) {
    console.error("❌ API Error:", err);
    return new Response(
      JSON.stringify({ error: err instanceof Error ? err.message : "Unknown error" }),
      { status: 500 }
    );
  }
}
