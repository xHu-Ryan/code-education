const express = require("express");
const path = require("path");

const app = express();
const port = 3000;

// FFmpeg.wasm 使用 SharedArrayBuffer 必需的响应头
app.use((req, res, next) => {
  res.setHeader("Cross-Origin-Opener-Policy", "same-origin");
  res.setHeader("Cross-Origin-Embedder-Policy", "require-corp");
  res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
  next();
});

app.use(express.static(path.join(__dirname)));

app.listen(port, () => {
  console.log(`视频剪辑工具已启动：http://localhost:${port}/video-editor.html`);
});