import express from "express";
import cors from "cors";
import { errorHandler } from "./middleware/errorHandler";
import aiRoutes from "./routes/ai";

const app = express();
 
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,              
}));

app.use(express.json());

app.use("/ai", aiRoutes);

app.use(errorHandler);

export default app;
