# AI Browser Homepage privacy notice

Version 2.1.0 · 13 December 2026

The project has no analytics, developer-operated data service or advertising SDK. The web host may log page requests. Each browser profile and origin has its own storage. Chrome's own bookmark synchronization is governed by the user's browser settings.

## Local data and permissions

The extension reads HTTP(S) bookmarks to show folders, recent links and search results. Creating a Chrome bookmark requires selecting the Chrome option. Changes and deletion of originals require confirmation. Hiding a link changes only this dashboard. The favicon permission loads icons through the browser. Optional history access is requested when selecting Frequent. Up to 250 recent results from the last 30 days are ranked in memory. Declining leaves local usage counts available.

Local storage holds preferences, bookmark copies and backups, hidden IDs, pins, visits, notes, daily focus, wallpaper, cached results and any configured API key in plaintext. The application does not sync these settings to a developer server. Older versions could write settings excluding the key to Chrome Sync. This release does not erase historical sync data. AI conversations are held in the current page. Clear chat or close the tab to discard them. Remove site data or uninstall to remove the current local store. This does not delete browser bookmarks, exported files, historical cloud copies or service logs.

## Home controls

The toolbar action opens the bundled dashboard. Setup links open browser settings without writing homepage or startup preferences. In the web version, selecting Set as home copies the page address without the query or fragment. Site icons and the default landscape are bundled locally.

## Connections you control

Local mode is the initial default. It disables automatic external widgets, remote wallpaper and port checks. Opening links, searches, web AI shortcuts and explicitly requested loopback AI calls remain available. Network presets can turn local mode off.

- Online mode requests weather from Open-Meteo using the configured coordinates. City search sends the entered name. Market requests send symbols to Binance. News requests go to selected services including AIHOT, GitHub, Algolia Hacker News and Equation News. RSS sends the entire subscription URL to rss2json. Use public feeds only.
- Port checks request configured local service URLs. Remote wallpapers contact their host. Link destinations and selected search engines receive normal browser requests and any submitted queries.
- Inline AI sends prompts, follow-up context, selected news and briefing interests to the model endpoint you configure. Compatible services receive the API key in an authorization header. AI bookmark search and classification ask before sending up to 80 titles and hostnames per action. Titles may themselves contain sensitive text. Do not send private material to untrusted providers. Third-party retention is governed by each provider.
- Layout files contain theme, component visibility, order, spacing, opacity and column count. Bookmark exports contain private local links. Share only the layout file.

For support use the [project issue tracker](https://github.com/stvictor-ai/ai-browser-homepage/issues). Never post personal exports or keys.
