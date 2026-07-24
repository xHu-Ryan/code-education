# 视频切片工作台

基于 **FFmpeg.wasm** 的纯前端视频剪辑与切片工具，所有处理均在浏览器本地完成，无需上传到服务器。

## 功能特性

- **多格式支持**：MPG、MPEG、MP4、MOV、AVI、MKV 等主流视频格式
- **时间轴预览**：可视化时间轴，支持拖拽标记片段起止时间
- **手动切片**：自定义起止时间，精确添加任意片段
- **自动切片**：按片段数量与权重比例自动均分视频
- **导出格式**：支持 MP4（推荐）等格式导出
- **GPU 检测**：自动检测 WebGPU / WebGL 可用性，优化图像处理性能
- **单片段 / 批量导出**：可逐个导出也可一键导出全部片段
- **本地处理**：依赖 FFmpeg.wasm，所有操作均在本地浏览器执行，保护隐私

## 环境要求

| 依赖 | 版本要求 |
|------|----------|
| Node.js | ≥ 14.x |
| Express | ^4.x |

> FFmpeg.wasm 的 `SharedArrayBuffer` 需要服务端响应特定的安全头（`COOP` / `COEP`），因此必须通过本项目提供的 Express 服务器访问，**不可直接双击打开 HTML 文件**。

## 快速开始

```bash
# 安装依赖
npm install

# 启动服务器
npm start
```

启动后在浏览器访问：[http://localhost:3000/video-editor.html](http://localhost:3000/video-editor.html)

## 目录结构

```
video-editor/
├── package.json        # 项目配置与依赖
├── server.js           # Express 静态服务器（设置必要安全响应头）
└── video-editor.html   # 前端主页面（包含全部 UI 与业务逻辑）
```

## 使用说明

1. 点击 **选择视频** 按钮，选取本地视频文件
2. 等待 FFmpeg 引擎加载完毕（状态指示灯变绿）
3. 在时间轴上拖动或手动输入起止时间，点击 **添加片段**
4. 也可使用 **自动切片** 功能，输入片段数量与权重比例后自动生成
5. 在右侧 **导出设置** 面板选择输出格式
6. 点击 **导出全部片段** 或针对单个片段点击导出按钮

## 常见问题

**Q: 启动报错 `TypeError: Object.hasOwn is not a function`**  
A: Node.js 版本过低（低于 v16），Express 5.x 不兼容。执行 `npm install express@4` 降级即可。

**Q: 页面打开后 FFmpeg 一直加载中**  
A: 请确保通过 `npm start` 启动服务器后访问，而非直接打开 HTML 文件。浏览器需要支持 `SharedArrayBuffer`（Chrome 92+、Edge 92+、Firefox 79+）。
