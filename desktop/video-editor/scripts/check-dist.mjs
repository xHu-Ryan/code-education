import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const requiredFiles = [
  "dist/index.html",
  "dist/ffmpeg/ffmpeg.min.js",
  "dist/ffmpeg/ffmpeg-core.js",
  "dist/ffmpeg/ffmpeg-core.wasm",
  "dist/ffmpeg/ffmpeg-core.worker.js",
];

for (const file of requiredFiles) {
  await access(resolve(projectDir, file));
}

const html = await readFile(resolve(projectDir, "dist/index.html"), "utf8");
if (/https?:\/\/(?:unpkg|cdn\.jsdelivr)\.com/i.test(html)) {
  throw new Error("The production HTML still depends on a public package CDN.");
}

console.log("Desktop frontend distribution is complete and self-contained.");
