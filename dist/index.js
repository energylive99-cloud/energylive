// server/index.ts
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

// server/routes.ts
import { createServer } from "http";
import { z } from "zod";

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
var users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull()
});
var quotes = pgTable("quotes", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  service: text("service").notNull(),
  message: text("message"),
  createdAt: timestamp("created_at").defaultNow()
});
var insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true
});
var insertQuoteSchema = createInsertSchema(quotes).pick({
  firstName: true,
  lastName: true,
  email: true,
  phone: true,
  service: true,
  message: true
});

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
  users;
  quotes;
  constructor() {
    this.users = /* @__PURE__ */ new Map();
    this.quotes = /* @__PURE__ */ new Map();
  }
  async getUser(id) {
    return this.users.get(id);
  }
  async getUserByUsername(username) {
    return Array.from(this.users.values()).find(
      (user) => user.username === username
    );
  }
  async createUser(insertUser) {
    const id = randomUUID();
    const user = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }
  async createQuote(insertQuote) {
    const id = randomUUID();
    const quote = {
      ...insertQuote,
      id,
      message: insertQuote.message || null,
      createdAt: /* @__PURE__ */ new Date()
    };
    this.quotes.set(id, quote);
    return quote;
  }
  async getQuotes() {
    return Array.from(this.quotes.values()).sort(
      (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
  }
};
var storage = new MemStorage();

// server/routes.ts
async function registerRoutes(app2) {
  app2.post("/api/quotes", async (req, res) => {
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
  app2.get("/api/quotes", async (req, res) => {
    try {
      const quotes2 = await storage.getQuotes();
      res.json(quotes2);
    } catch (err) {
      res.status(500).json({ success: false, error: "Failed to fetch quotes" });
    }
  });
  const httpServer = createServer(app2);
  const PORT = Number(process.env.PORT) || 5e3;
  const HOST = "127.0.0.1";
  httpServer.listen(PORT, HOST, () => {
    console.log(`\u2705 API Server running at http://${HOST}:${PORT}`);
  });
  return httpServer;
}

// server/index.ts
var __filename = fileURLToPath(import.meta.url);
var __dirname = path.dirname(__filename);
var app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
var publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));
app.get("*", (req, res) => {
  res.sendFile(path.join(publicDir, "index.html"));
});
(async () => {
  await registerRoutes(app);
})();
