// server/routes.ts
import { createServer } from "http";
import { z } from "zod";
import { insertQuoteSchema } from "../shared/schema";
import { storage } from "./storage";

export async function registerRoutes(app: any) {
  app.post("/api/quotes", async (req, res) => {
    try {
      const validated = insertQuoteSchema.parse(req.body);
      const quote = await storage.createQuote(validated);
      res.json({ success: true, quote });
    } catch (err) {
      if (err instanceof z.ZodError) {
        res.status(400).json({ success: false, error: "Validation failed", details: err.errors });
      } else {
        res.status(500).json({ success: false, error: "Internal server error" });
      }
    }
  });

  app.get("/api/quotes", async (req, res) => {
    try {
      const quotes = await storage.getQuotes();
      res.json(quotes);
    } catch (err) {
      res.status(500).json({ success: false, error: "Failed to fetch quotes" });
    }
  });

  // 🟢 FIX: Bind to localhost instead of 0.0.0.0
  const httpServer = createServer(app);
  const PORT = Number(process.env.PORT) || 5000;
  const HOST = "127.0.0.1";

  httpServer.listen(PORT, HOST, () => {
    console.log(`✅ API Server running at http://${HOST}:${PORT}`);
  });

  return httpServer;
}
