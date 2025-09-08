import { redisSubscriber } from "../redis";
import { generateLowStockInsight } from "../services/aiInsights";
import { log } from "../utils/logger";

export async function subscribeToProductEvents() {
  await redisSubscriber.subscribe("product-events", async (message) => {
    const event = JSON.parse(message);

    if (event.type === "LowStockWarning") {
      log("🤖 AI received LowStockWarning:", event.payload);

      const insight = await generateLowStockInsight(event.payload);
      log("✨ AI Insight:", insight);
      // TODO: push this to Notifications or save in DB
    }
  });
}
