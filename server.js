import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import geminiHandler from "./api/gemini.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const envPort = Number(process.env.PORT);
const nginxPort = Number(process.env.NGINX_PORT);
const PORT =
  envPort && (!nginxPort || envPort !== nginxPort)
    ? envPort
    : Number(process.env.DEFAULT_APP_PORT) || 3000;
const HOST = "0.0.0.0";

app.use(express.json({ limit: "2mb" }));

function getFirebaseConfigFromEnv() {
  const apiKey = (process.env.FIREBASE_API_KEY || "").trim();
  const projectId = (process.env.FIREBASE_PROJECT_ID || "").trim();
  if (!apiKey || !projectId) return null;
  const config = {
    apiKey,
    authDomain: (process.env.FIREBASE_AUTH_DOMAIN || "").trim(),
    projectId,
    storageBucket: (process.env.FIREBASE_STORAGE_BUCKET || "").trim(),
    messagingSenderId: (process.env.FIREBASE_MESSAGING_SENDER_ID || "").trim(),
    appId: (process.env.FIREBASE_APP_ID || "").trim(),
  };
  const measurementId = (process.env.FIREBASE_MEASUREMENT_ID || "").trim();
  if (measurementId) config.measurementId = measurementId;
  return config;
}

// Mount existing serverless Gemini proxy route
app.all("/api/gemini", (req, res) => geminiHandler(req, res));

// Expose public Firebase web client config strictly from environment variables
app.get("/api/firebase-config", (_req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.json(getFirebaseConfigFromEnv());
});

// Serve runtime client config from env vars (no hardcoded keys in repo)
app.get("/config.local.js", (_req, res) => {
  const fbConfig = getFirebaseConfigFromEnv();
  res.setHeader("Cache-Control", "no-store");
  res.type("application/javascript");
  res.send(
    "window.LOCAL_GEMINI_KEY = window.LOCAL_GEMINI_KEY || '';\n" +
    `window.FIREBASE_CONFIG = ${JSON.stringify(fbConfig)};\n`
  );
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

const server = app.listen(PORT, HOST, () => {
  console.log(`PixelMatrix Studio running at http://${HOST}:${PORT}`);
});

server.on("error", (err) => {
  console.error("Failed to start PixelMatrix Studio:", err);
  process.exit(1);
});
