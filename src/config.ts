import dotenv from "dotenv";
dotenv.config();

export const config = {
  port: process.env.PORT || 4003,
  redisUrl: process.env.REDIS_URL || "redis://localhost:6379",
  openAiApiKey: process.env.OPENAI_API_KEY || "",
};
