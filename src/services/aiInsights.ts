import OpenAI from "openai";
import { config } from "../config";

const client = new OpenAI({ apiKey: config.openAiApiKey });

export async function generateLowStockInsight(product: any) {
  const prompt = `The product "${product.name}" is low on stock with quantity ${product.quantity}. 
Suggest actions a seller should take (like reorder level, bundle promotions, or price adjustments).`;

  const response = await client.chat.completions.create({
    model: "gpt-4o-mini",
    messages: [{ role: "user", content: prompt }],
    max_tokens: 100,
  });

  return response.choices[0].message?.content ?? "No insight generated.";
}
