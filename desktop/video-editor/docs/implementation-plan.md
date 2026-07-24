# Tauri Video Editor Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Create an isolated Tauri 2 desktop project based on `html/video-editor` without modifying the source HTML project.

**Architecture:** Copy the source page into a standalone Vite frontend, package FFmpeg.wasm locally, and host it in a minimal-permission Tauri window. Native Windows and macOS runners build their own installer formats.

**Tech Stack:** HTML/CSS/JavaScript, Vite 6, FFmpeg.wasm 0.11.6, Tauri 2, Rust 2021.

## Global Constraints

- Do not modify any file under `html/video-editor`.
- Keep all desktop project source under `desktop/video-editor`.
- Keep video processing local and package FFmpeg runtime files without CDN access.
- Build Windows on Windows and macOS on macOS.

---

### Task 1: Isolated frontend

**Files:**
- Create: `desktop/video-editor/src/index.html`
- Create: `desktop/video-editor/package.json`
- Create: `desktop/video-editor/vite.config.js`
- Create: `desktop/video-editor/scripts/copy-ffmpeg-assets.mjs`
- Create: `desktop/video-editor/scripts/check-dist.mjs`

**Interfaces:**
- Consumes: a one-time copy of `html/video-editor/video-editor.html`.
- Produces: self-contained `desktop/video-editor/dist`.

- [x] **Step 1:** Copy the source page and verify identical SHA-256 hashes before desktop-only edits.
- [x] **Step 2:** Replace the CDN script with packaged FFmpeg files and set the local `corePath`.
- [x] **Step 3:** Install exact FFmpeg dependencies and Vite.
- [x] **Step 4:** Run `npm run build:web`; expect the distribution smoke check to pass.

### Task 2: Tauri host

**Files:**
- Create: `desktop/video-editor/src-tauri/Cargo.toml`
- Create: `desktop/video-editor/src-tauri/build.rs`
- Create: `desktop/video-editor/src-tauri/src/main.rs`
- Create: `desktop/video-editor/src-tauri/tauri.conf.json`
- Create: `desktop/video-editor/src-tauri/capabilities/default.json`

**Interfaces:**
- Consumes: `desktop/video-editor/dist`.
- Produces: a 1280×820 desktop application with only core window permissions.

- [x] **Step 1:** Create the minimal Tauri Rust entry point.
- [x] **Step 2:** Configure COOP/COEP response headers and the local-only CSP.
- [x] **Step 3:** Restrict the main window to `core:default`.
- [ ] **Step 4:** Run `cargo check --manifest-path src-tauri/Cargo.toml`; expect exit 0.

### Task 3: Native bundles and documentation

**Files:**
- Create: `desktop/video-editor/assets/app-icon.svg`
- Create: `desktop/video-editor/src-tauri/icons/*`
- Create: `.github/workflows/video-editor-desktop.yml`
- Create: `desktop/video-editor/README.md`

**Interfaces:**
- Consumes: the verified Tauri application.
- Produces: NSIS/MSI on Windows and app/DMG on Intel and Apple Silicon macOS.

- [x] **Step 1:** Generate Tauri platform icons from `assets/app-icon.svg`.
- [x] **Step 2:** Configure the native-platform CI matrix.
- [x] **Step 3:** Document development, building, output paths, wasm limits, and signing.
- [ ] **Step 4:** Run a current-host no-bundle build; expect exit 0.

## Self-Review

- Spec coverage: the project is isolated, based on the supplied HTML, and contains Windows and macOS build targets.
- Placeholder scan: no deferred production code or unspecified interfaces remain.
- Type consistency: Vite produces `dist`, which Tauri consumes through `frontendDist: ../dist`.
