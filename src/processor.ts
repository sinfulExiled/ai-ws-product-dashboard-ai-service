// ai-service/src/processor.ts
import Redis from "ioredis";

const redis = new Redis({ host: process.env.REDIS_HOST || "redis" });

export function startAIConsumer() {
  redis.subscribe("events", () => {
    console.log("🤖 AI Service subscribed to Redis events");
  });

  redis.on("message", async (_, message) => {
    const event = JSON.parse(message);

    if (event.type === "LowStockWarning") {
      console.log("🤖 AI analyzing:", event);

      // Fake AI insight
      const aiInsight = {
        type: "AIRecommendation",
        message: `AI suggests reordering product ${event.productId} (current stock ${event.quantity}).`,
        timestamp: new Date().toISOString(),
      };

      // Publish AI insight back for Notifications
      await redis.publish("events", JSON.stringify(aiInsight));
      console.log("📢 AI published insight:", aiInsight);
    }
  });
}
