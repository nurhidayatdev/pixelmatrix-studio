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

fs.writeFileSync(
  path.join(distDir, "config.local.js"),
  "window.LOCAL_GEMINI_KEY = window.LOCAL_GEMINI_KEY || '';\n",
  "utf8"
);

console.log(`Built ${publicFiles.length} static assets into dist/`);
