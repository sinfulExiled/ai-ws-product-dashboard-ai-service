import { Router } from "express";
import { summarizeSalesTrends } from "../services/aiSummarizer";

const router = Router();

router.post("/summarize", async (req, res, next) => {
  try {
    const { data } = req.body;
    const summary = await summarizeSalesTrends(data);
    res.json({ summary });
  } catch (err) {
    next(err);
  }
});

export default router;
