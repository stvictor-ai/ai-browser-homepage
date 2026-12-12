# AI 浏览器主页 · DIY 个人起始页 (AI Browser Homepage) ⚡

> **告别广告满屏的传统浏览器主页！零配置、零后端、100% 本地隐私优先的 DIY AI 浏览器主页 & Chrome 新标签页扩展。**
> 装上即可把杂乱的 Chrome 书签与浏览历史，自动变成集成「多 AI 指令框 + 页内 Ollama/大模型流式问答 + 多源实时热榜 + 本地开发端口雷达 + Raycast 级极客工具」的专属浏览器主页。

[在线 Live Demo](https://stvictor-ai.github.io/ai-browser-homepage/) · [English README](./README.md) · **零第三方依赖** · **Chrome Manifest V3** · **毫秒级秒开** · **MIT 开源协议**

![AI 浏览器主页预览](./assets/preview.png)

---

## ✨ 核心特性

1. **⚡ Chrome 书签与历史记录实时自动同步（扩展模式）**
   - 在任意网页按 `⌘D` / `Ctrl+D` 收藏书签，**0 秒自动同步进主页对应分组**（新收藏自动带 `NEW` 角标，并在首屏「最新收藏」栏倒序展示）；同时自动读取 `chrome.history` 展示你真实最常访问的高频网站。
   - **🧹 智能整理书签**：支持一键导入 `bookmarks.html`，自动去重、剥离 `utm_*` 追踪参数并按语义智能归类。
2. **🤖 多引擎超级指令框 + 页内流式 AI 助手**
   - 按 `/` 或 `⌘K` 聚焦，`Tab` 秒切 **智能直达 / ⚡ 页内 AI / Google / ChatGPT / Claude / Perplexity / DeepSeek / GitHub / X**。
   - **页内流式直连**：支持零成本直连本机 **Ollama (`http://127.0.0.1:11434`)** 或配置任意 **OpenAI 兼容接口**（DeepSeek / OpenRouter / OpenAI，密钥仅存本地 `localStorage`）。
   - **✨ 一键 AI 总结今日热榜**：自动提取当前双栏情报流头条生成今日简报；悬停任意快讯支持一键 `✨ AI解读`。
3. **🛠️ Raycast 级即时极客小工具（免开第三方网页）**
   - **即时安全计算器**：直接输入 `(47620 - 45800) / 45800 * 100` 或 `2^16` 即算即复制
   - **时间戳转换**：输入 `ts`、`now` 或 `ts 1797059955`
   - **Base64 / URL 编解码**：`b64 你好`、`b64d ...`、`url ...`、`urld ...`
   - **色彩格式互转**：`#6366F1` ↔ `rgb(99, 102, 241)` 实时色块预览
   - **链上合约识别**：粘贴 Solana 或 EVM (`0x...`) 地址自动弹出 GMGN / DEX Screener 看盘按钮
   - **斜杠快捷指令**：`/ask 提问`、`/todo 速记`、`/focus 45`（自定义番茄钟）、`/theme cyber`、`/lang en`
4. **📡 可插拔多源实时情报流 & 角色模板向导**
   - 内置 **4 套一键角色预设**（`🚀 全栈极客+市场` / `🤖 AI 与独立开发者` / `📈 Web3 与量化交易` / `✨ 极简专注模式`）。
   - 左右双栏可自由组合 5 大免 Key 数据源：**AIHOT**、**GitHub Trending 热门开源**（支持按语言过滤）、**Hacker News**、**方程式新闻**、以及**自定义 RSS 订阅**。
5. **🟢 本地服务端口雷达（Localhost Radar）与视觉系统**
   - 自定义监控本机开发与 AI 端口在线状态（预置一键添加 `Ollama :11434`、`Vite :5173`、`Next.js :3000`、`FastAPI :8000`、`ComfyUI :8188`）。
   - 内置 **极光 / 赛博 / 摩卡 / 冰川** 4 套主题 + 自定义壁纸、光标追光聚光灯边框、3D 磁贴微倾、拖拽排序、全球城市天气搜索与中英双语一键切换。

---

## 📦 快速安装

### 方式一：作为 Chrome / Edge / Arc 扩展加载（推荐 · 开启书签自动同步）
1. 克隆或下载本仓库：
   ```bash
   git clone https://github.com/stvictor-ai/ai-browser-homepage.git
   ```
2. 打开浏览器 `chrome://extensions`，开启右上角 **「开发者模式」**。
3. 点击左上角 **「加载已解压的扩展程序」**，选择 `ai-browser-homepage` 目录即可。

### 方式二：GitHub Pages 在线部署 / 本地单页直开
- Fork 本仓库并在 GitHub **Settings → Pages** 开启部署（已内置 GitHub Actions 自动部署与 Release 打包工作流），即可获得免安装的在线个人主页与 Live Demo。

---

## 📄 开源协议

基于 [MIT License](./LICENSE) 开源，零追踪，100% 本地隐私存储。
