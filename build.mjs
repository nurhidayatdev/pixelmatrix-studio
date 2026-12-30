import fs from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const publicFiles = [
  "index.html",
  "styles.css",
  "app.js",
  "manifest.webmanifest",
  "icon.svg",
  "sw.js",
];

fs.rmSync(distDir, { recursive: true, force: true });
fs.mkdirSync(distDir, { recursive: true });

for (const file of publicFiles) {
  fs.copyFileSync(path.resolve(file), path.join(distDir, file));
}

const apiKey = (process.env.FIREBASE_API_KEY || "").trim();
const projectId = (process.env.FIREBASE_PROJECT_ID || "").trim();
const firebaseConfig = apiKey && projectId
  ? {
      apiKey,
      authDomain: (process.env.FIREBASE_AUTH_DOMAIN || "").trim(),
      projectId,
      storageBucket: (process.env.FIREBASE_STORAGE_BUCKET || "").trim(),
      messagingSenderId: (process.env.FIREBASE_MESSAGING_SENDER_ID || "").trim(),
      appId: (process.env.FIREBASE_APP_ID || "").trim(),
      ...((process.env.FIREBASE_MEASUREMENT_ID || "").trim()
        ? { measurementId: (process.env.FIREBASE_MEASUREMENT_ID || "").trim() }
        : {}),
    }
  : null;

fs.writeFileSync(
  path.join(distDir, "config.local.js"),
  "window.LOCAL_GEMINI_KEY = window.LOCAL_GEMINI_KEY || '';\n" +
    `window.FIREBASE_CONFIG = ${JSON.stringify(firebaseConfig)};\n`,
  "utf8"
);

console.log(`Built ${publicFiles.length} static assets into dist/`);
