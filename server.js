import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import geminiHandler from "./api/gemini.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = "0.0.0.0";

app.use(express.json({ limit: "2mb" }));

// Mount existing serverless Gemini proxy route
app.all("/api/gemini", (req, res) => geminiHandler(req, res));

// Provide an empty config.local.js stub to avoid 404 console errors
app.get("/config.local.js", (_req, res) => {
  res.type("application/javascript");
  res.send("window.LOCAL_GEMINI_KEY = window.LOCAL_GEMINI_KEY || '';\n");
});

// Explicitly serve only public frontend assets
const publicFiles = {
  "/": { file: "index.html", type: "text/html; charset=utf-8" },
  "/index.html": { file: "index.html", type: "text/html; charset=utf-8" },
  "/styles.css": { file: "styles.css", type: "text/css; charset=utf-8" },
  "/app.js": { file: "app.js", type: "application/javascript; charset=utf-8" },
  "/manifest.webmanifest": { file: "manifest.webmanifest", type: "application/manifest+json; charset=utf-8" },
  "/icon.svg": { file: "icon.svg", type: "image/svg+xml" },
  "/sw.js": { file: "sw.js", type: "application/javascript; charset=utf-8" },
};

for (const [route, { file, type }] of Object.entries(publicFiles)) {
  app.get(route, (_req, res) => {
    res.type(type);
    res.sendFile(path.join(__dirname, file));
  });
}

// SPA fallback for client routes (excluding /api/* and missing files with extensions)
app.get(/^\/(?!api\/)[^.]*$/, (_req, res) => {
  res.type("text/html; charset=utf-8");
  res.sendFile(path.join(__dirname, "index.html"));
});

app.listen(PORT, HOST, () => {
  console.log(`PixelMatrix Studio running at http://${HOST}:${PORT}`);
});
