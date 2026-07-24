import { copyFile, mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const outputDir = resolve(projectDir, "public", "ffmpeg");
const assets = [
  ["@ffmpeg/ffmpeg/dist/ffmpeg.min.js", "ffmpeg.min.js"],
  ["@ffmpeg/core/dist/ffmpeg-core.js", "ffmpeg-core.js"],
  ["@ffmpeg/core/dist/ffmpeg-core.wasm", "ffmpeg-core.wasm"],
  ["@ffmpeg/core/dist/ffmpeg-core.worker.js", "ffmpeg-core.worker.js"],
];

await mkdir(outputDir, { recursive: true });

for (const [source, destination] of assets) {
  await copyFile(
    resolve(projectDir, "node_modules", source),
    resolve(outputDir, destination),
  );
}

console.log(`FFmpeg runtime assets copied to ${outputDir}`);
