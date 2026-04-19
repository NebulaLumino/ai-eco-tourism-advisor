import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

function getClient() {
  return new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.OPENAI_API_KEY ?? "sk-dummy",
  });
}

export async function POST(req: NextRequest) {
  try {
    const { destination, priority, comfort } = await req.json();

    const prompt = `You are an AI sustainable eco-tourism advisor. A traveler is planning a trip and wants eco-friendly options.

Destination: ${destination}
Environmental Priority: ${priority}
Comfort Level: ${comfort}

Provide a comprehensive eco-tourism plan including:
1. Eco-certified accommodation alternatives (with certification logos described)
2. Low-impact transportation options within the destination
3. Carbon offset recommendations with estimated CO2 savings
4. Responsible tour operators focused on ${priority}
5. Sustainable dining options (local, organic, zero-waste restaurants)
6. Wildlife-friendly activities vs. ones to avoid
7. A 3-day itinerary that minimizes environmental impact while maximizing experience

Format your response with clear markdown headers and bullet points. Be specific with names, locations, and estimated costs where possible.`;

    const client = getClient();
    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7,
      max_tokens: 1200,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
