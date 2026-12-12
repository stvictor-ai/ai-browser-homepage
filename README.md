# AI Browser Homepage ⚡

> **DIY AI Browser Homepage & Chrome New Tab Extension (DIY AI 浏览器主页) — Zero-config, 100% local-first.**
> Replace traditional ad-bloated browser homepages with a fast, DIY AI command center: live Chrome bookmarks & history sync, multi-AI bar, inline Ollama/LLM streaming, real-time tech/crypto feeds, instant developer tools & localhost port radar.

[Live Demo](https://stvictor-ai.github.io/ai-browser-homepage/) · [简体中文文档](./README.zh-CN.md) · **Zero Dependencies** · **Manifest V3** · **< 25ms Load** · **MIT License**

![AI Browser Homepage Preview](./assets/preview.png)

---

## ✨ Why AI Browser Homepage?

Most open-source browser startpages fall into two extremes:
- **Aesthetic minimal tabs** (*Bonjourr*, *Tabliss*) look great, but lack live intelligence feeds, developer tools, and automatic Chrome bookmark organization.
- **Self-hosted homelab dashboards** (*Glance*, *Homepage*) are powerful, but require running Docker containers and editing hundreds of lines of YAML.

**AI Browser Homepage** bridges both worlds in **pure, dependency-free vanilla HTML/CSS/JS** — running either as a **Chrome / Edge / Brave / Arc New Tab Extension** (with live `⌘D` bookmark & history sync) or as a **standalone DIY browser homepage / GitHub Pages site** with zero build step.

---

## 🚀 Key Features

- **⚡ Live Chrome Bookmarks & History Sync (Extension Mode)**
  - Automatically syncs every bookmark you save with `⌘D` / `Ctrl+D` in real time (`chrome.bookmarks`), preserving folders, surfacing newly added links with a `NEW` badge, and ranking your real top-visited sites (`chrome.history`).
  - **🧹 Smart Bookmark Organizer**: One-click deduplication, UTM/tracking parameter stripping, and semantic auto-categorization when importing `bookmarks.html`.
- **🤖 Multi-AI Command Bar & Inline Streaming Copilot**
  - Press `/` or `⌘K` to focus; press `Tab` to cycle between **Smart Go, Inline AI, Google, ChatGPT, Claude, Perplexity, DeepSeek, GitHub, and X**.
  - **Inline Streaming AI**: Connect your local **Ollama (`http://127.0.0.1:11434`)** for free 100% offline streaming answers, or plug in any **OpenAI-compatible API** (DeepSeek, OpenRouter, OpenAI) stored strictly in your browser's `localStorage`.
  - **✨ 1-Click AI Feed Briefing**: Summarize today's top tech & market headlines across active feeds in one click, or hover any headline for `✨ AI Explain`.
- **🛠️ Raycast-Grade Instant Micro-Tools (No External Sites Needed)**
  - **Safe Math Calculator**: `(47620 - 45800) / 45800 * 100` or `2^16` (MV3 CSP-safe recursive parser, zero `eval`)
  - **Unix Timestamp Converter**: `ts`, `now`, or `ts 1797059955`
  - **Base64 & URL Codec**: `b64 hello`, `b64d aGVsbG8=`, `url ...`, `urld ...`
  - **Color Converter**: `#6366F1` ↔ `rgb(99, 102, 241)` with live color swatch
  - **Token Contract Detector**: Paste any Solana or EVM (`0x...`) address for instant GMGN / DEX Screener lookup
  - **Slash Commands**: `/ask <prompt>`, `/todo <note>`, `/focus 45`, `/theme cyber`, `/lang en`
- **📡 Pluggable Multi-Source Intelligence Feeds (Zero API Key Required)**
  - Mix and match any two live feeds side-by-side (or hide them for Zen mode):
    - **AIHOT** (Live AI Hot Topics, Curated Scores & Daily Digest)
    - **GitHub Trending** (Hottest new open-source repos filterable by `TypeScript`, `Python`, `Rust`, `Go`)
    - **Hacker News** (Front Page & Latest via Algolia HN API)
    - **EquationNews** (Real-time Crypto & TradFi market wire)
    - **Custom RSS** (Any blog, Substack, or tech RSS feed)
- **🟢 Localhost Service Radar & Head-Widgets**
  - Monitor local dev & AI ports with live green pulsing indicators (`Ollama :11434`, `Vite :5173`, `Next.js :3000`, `FastAPI :8000`, `ComfyUI :8188`).
  - Toggleable **24h Crypto Sparkline Pulse Strip**, **Worldwide Weather Capsule** (Open-Meteo Geocoding), **Focus Pomodoro Timer**, and **Slide-Over Scratchpad (`⌘.`)**.
- **🎨 4 Crafted Themes & Cursor-Tracking 3D Spotlight**
  - Instant switching between **Aurora** (Obsidian Glass), **Cyber** (OLED Neon HUD), **Mocha** (Catppuccin Mocha), and **Glacier** (VisionOS Light), plus custom wallpaper support, 3D tilt dock tiles, and drag-to-reorder pinned favorites.
  - **Full Bilingual UI**: 1-click toggle between **English** and **简体中文**.

---

## 📦 Installation

### Option 1: Chrome / Edge / Brave / Arc Extension (Recommended — Full Live Sync)

1. Clone or download this repository:
   ```bash
   git clone https://github.com/stvictor-ai/ai-browser-homepage.git
   ```
2. Open `chrome://extensions` in your browser and enable **Developer mode** (top-right).
3. Click **Load unpacked** and select the `ai-browser-homepage` folder.
4. Open a New Tab (`⌘T` / `Ctrl+T`) — you're live!

### Option 2: GitHub Pages / Static Web Demo (Zero Install)

1. Fork this repository on GitHub.
2. Go to **Settings → Pages** and deploy from the `main` branch (or let the included GitHub Actions workflow deploy automatically).
3. Set your published `https://stvictor-ai.github.io/ai-browser-homepage/` URL (or local `file:///.../index.html`) as your browser homepage.

---

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
| :--- | :--- |
| `/` or `⌘K` / `Ctrl+K` | Focus the Command Bar |
| `Tab` / `Shift+Tab` | Cycle search & AI engines |
| `⌥1` – `⌥0` (`Alt+1..0`) | Launch pinned Quick Dock items `1` through `10` |
| `⌘.` / `Ctrl+.` | Toggle Slide-Over Scratchpad |
| `↑` / `↓` + `Enter` | Navigate & launch live bookmark matches |
| `Esc` | Clear search or close active modal/drawer |

---

## 🔒 Privacy Architecture

- **100% Client-Side**: Zero analytics, zero telemetry, zero external tracking scripts, and zero backend servers.
- **Local Storage Only**: Your bookmarks, notes, and optional LLM API keys never leave your browser (`localStorage`). When Chrome Sync is used in Extension mode, API keys are explicitly excluded from cloud sync.

---

## 📄 License

Released under the [MIT License](./LICENSE).
