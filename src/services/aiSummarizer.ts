import OpenAI from "openai";
import { config } from "../config";

const client = new OpenAI({ apiKey: config.openAiApiKey });

export async function summarizeSalesTrends(data: any[]) {
  const prompt = `Summarize sales and inventory trends for the following products: ${JSON.stringify(
    data
  )}`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 150,
  });

  return response.choices[0].message?.content ?? "No summary generated.";
}
