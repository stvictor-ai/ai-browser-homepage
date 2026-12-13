# AI Browser Homepage 2.1

[简体中文](README.zh-CN.md) · [Privacy](PRIVACY.md) · [Layouts](templates) · [Store kit](store/LISTING.md)

A keyboard-friendly new tab for bookmarks, searches, optional AI and daily focus. Local mode is enabled by default. No build step or runtime dependencies.

![New tab](assets/preview.png)

## Set as home

The installed extension replaces the New Tab page. Pin its toolbar icon to open the dashboard in one click. Use Set as home to open Chrome's Appearance or On startup settings, then choose the New Tab page for either. The extension does not change these preferences automatically.

On the web or a local file, Set as home copies the page URL. Paste it into the browser's custom homepage or startup preferences. Keep local files in a stable directory. Use the top-right ••• menu for themes, language and presets.

## Install

Open index.html directly, serve the project root on a static host, or unzip the extension and use **Load unpacked** in developer mode on chrome://extensions. Select the folder containing manifest.json. Different origins and extension IDs have separate storage. Back up your current dashboard before switching installations.

Choose Zen or Custom to start locally. AI, Developer, Trading and All-in-one enable online services and may check local ports. Presets preserve saved links but replace feed and radar settings. In Layout, reorder eight widgets, adjust card spacing, opacity and columns, or import one of the included templates. Layout files omit URLs, secrets, notes and bookmarks.

![Layout studio](assets/studio.png)

## Using the dashboard

- Add a local link or explicitly choose Chrome. Chrome edits and deletions require confirmation. Hide here keeps the original. Restore hidden links from the footer. History permission is requested on demand.
- Use the footer for bookmark HTML import, local JSON backup and one-step undo. JSON restore replaces local links. Neither export nor undo covers Chrome originals.
- Press / or Cmd/Ctrl K to focus, Tab to cycle engines. Try 2^16, ts, b64 hello, /focus 25, /todo coffee or /theme glacier. Add search engines one per line in Settings, for example `Bing | https://www.bing.com/search?q={q}`.
- Configure an Ollama or compatible model in Settings. The service must accept browser requests from your origin. Local mode restricts inline AI to loopback. Keys are stored as plaintext in local storage. Use a trusted origin and service.
- Start a conversation with /ask and follow up below the answer. Use /find with a description to search saved links, or /sort for a preview of new local categories and descriptions. Both request confirmation before sending the first 80 titles and domains. Set interests to customize the news briefing.
- Online services may be limited by availability, region or CORS. RSS sends the complete feed URL to rss2json. Use public feeds only. See [privacy details](PRIVACY.md).

## Development

Run these from the repository root with Node 22+ and zip/unzip. The browser suite uses a disposable Chromium profile. Never point it at an existing profile.

```sh
node tests/core.cjs
sh store/package.sh
npm install --no-save --package-lock=false playwright-core
npx playwright-core install chromium --no-shell
node tests/browser.cjs
```

Set TEST_ROOT to an absolute unpacked directory to verify a ZIP. Set CAPTURE=1 only in a source checkout to regenerate screenshots. Publish static Pages from the main branch root. The workflow tests and packages pushes. Matching v-prefixed version tags create draft releases.

### Adding a widget

Add a hidden section as a direct child of .app and register it in a bundled JS file loaded between js/workspace.js and js/app.js. For example, for a section with id reading:

```js
Workspace.register({id:'reading',selector:'#reading',zh:'阅读',en:'Reading'});
```

Use a unique lowercase ID, start hidden, respect local mode and pause work while hidden. Keep executable code bundled. Layout imports accept registered IDs only. Include the new widget in the core test count.

[MIT](LICENSE)
