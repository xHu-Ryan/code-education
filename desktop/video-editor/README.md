# 视频切片工作台（Tauri 桌面版）

这是一个基于 `html/video-editor` 重建的独立桌面项目。原 HTML 项目不会在开发、构建或运行过程中被读取或修改；迁移后的页面副本位于 `src/index.html`。

应用使用 Tauri 2 提供 Windows/macOS 桌面窗口，使用 FFmpeg.wasm 在本机内存中完成视频预览、切片和导出。FFmpeg 的 JavaScript、WASM 和 Worker 文件随应用打包，运行时不依赖 CDN，也不会上传视频。

## 目录

```text
desktop/video-editor/
├─ src/index.html                 # 从原页面迁移的桌面前端
├─ scripts/                       # FFmpeg 资源准备和产物检查
├─ assets/app-icon.svg            # 应用图标源文件
├─ src-tauri/                     # Rust、Tauri 配置和平台图标
├─ package.json
└─ vite.config.js
```

## 环境要求

通用环境：

- Node.js 20 或更高版本
- Rust stable（推荐通过 rustup 安装）

Windows：

- Windows 10/11
- Microsoft C++ Build Tools（Desktop development with C++）
- Windows 10/11 SDK
- WebView2 Runtime

macOS：

- macOS 11 或更高版本
- Xcode Command Line Tools：`xcode-select --install`

## 安装与开发

```bash
cd desktop/video-editor
npm install
npm run tauri:dev
```

只验证前端资源：

```bash
npm run build:web
npm run check:config
```

第一条命令会复制本地 FFmpeg 运行时、构建 `dist/`，并检查最终 HTML 是否仍然引用公共包 CDN。第二条命令检查 Tauri 入口目录、隔离响应头、原生 bundle 目标和平台图标。

## 构建 Windows

必须在 Windows 主机运行：

```powershell
npm ci
npm run build:windows
```

产物目录：

- NSIS：`src-tauri/target/release/bundle/nsis/`
- MSI：`src-tauri/target/release/bundle/msi/`

## 构建 macOS

必须在 macOS 主机运行：

```bash
npm ci
npm run build:mac
```

产物目录：

- App：`src-tauri/target/release/bundle/macos/`
- DMG：`src-tauri/target/release/bundle/dmg/`

Intel 与 Apple Silicon 安装包由仓库根目录的 `.github/workflows/video-editor-desktop.yml` 分别构建。工作流同时构建 Windows x64 安装包。

## 跨平台实现说明

- Tauri 响应统一设置 `Cross-Origin-Opener-Policy` 和 `Cross-Origin-Embedder-Policy`，满足多线程 FFmpeg.wasm 对 `SharedArrayBuffer` 的要求。
- Webview 仅获得 `core:default` 权限，不开放 Shell、进程、任意文件系统或网络插件。
- 所有媒体数据都在本机 Webview/FFmpeg.wasm 内处理。
- FFmpeg.wasm 的单个输入文件受 WebAssembly 内存和文件系统限制；实际使用建议小于 2 GB。高清视频转码会占用较多内存和 CPU。

## 发布签名

未签名安装包适合本地测试。对外发布时：

- Windows 安装包应配置代码签名证书。
- macOS App/DMG 应使用 Apple Developer ID 签名并完成 notarization（公证）。

签名凭据不要提交到仓库，应通过本机环境变量或 CI Secret 注入。
