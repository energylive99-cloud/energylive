import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { createServer } from "http";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = createServer(app);

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Simple test route
app.get("/api/test", (req, res) => {
  res.json({ success: true, message: "🚀 Express backend is live!" });
});

// ✅ Serve built client (after npm run build)
const publicPath = path.join(__dirname, "public");
app.use(express.static(publicPath));

app.get("*", (req, res) => {
  res.sendFile(path.join(publicPath, "index.html"));
});

// ✅ PORT + HOST
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 5000;

// ⚡ THIS IS THE FIX ⚡
const HOST = process.env.HOST || "127.0.0.1"; // Never use "0.0.0.0" on Windows!

// ✅ Start server
server.listen(PORT, HOST, () => {
  console.log(`✅ Server running at http://${HOST}:${PORT}`);
});

// ✅ Handle errors
server.on("error", (err) => {
  console.error("❌ Server Error:", err.message);
  if (err.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
  } else if (err.code === "ENOTSUP") {
    console.error(`This system doesn’t support host binding on 0.0.0.0`);
  } else {
    console.error(err);
  }
});
