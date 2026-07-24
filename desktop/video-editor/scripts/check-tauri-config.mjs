import { access, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const config = JSON.parse(
  await readFile(resolve(projectDir, "src-tauri", "tauri.conf.json"), "utf8"),
);
const headers = config.app?.security?.headers ?? {};

if (config.build?.frontendDist !== "../dist") {
  throw new Error("Tauri frontendDist must point to ../dist.");
}
if (config.bundle?.targets !== "all") {
  throw new Error("Tauri must build all native bundle formats for each host.");
}
if (headers["Cross-Origin-Opener-Policy"] !== "same-origin") {
  throw new Error("Missing COOP header required by FFmpeg.wasm.");
}
if (headers["Cross-Origin-Embedder-Policy"] !== "require-corp") {
  throw new Error("Missing COEP header required by FFmpeg.wasm.");
}

for (const icon of config.bundle.icon) {
  await access(resolve(projectDir, "src-tauri", icon));
}

console.log("Tauri desktop configuration and bundle icons are complete.");
