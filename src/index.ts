import app from "./app";
import { config } from "./config";
import { initRedis } from "./redis";
import { subscribeToProductEvents } from "./events/product";

async function start() {
  await initRedis();
  await subscribeToProductEvents();

  app.listen(config.port, () => {
    console.log(`🚀 AI Service running on http://localhost:${config.port}`);
  });
}

start().catch((err) => {
  console.error("❌ Failed to start AI Service:", err);
});
