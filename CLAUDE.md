# BraveExtensions

Custom Brave browser extensions for personal use. Brave is Chromium-based, so all extensions use the standard Chrome Extension APIs and Manifest V3.

## Project Structure

```
BraveExtensions/
├── CLAUDE.md
├── myExtensions.md          # Human-readable extension docs
├── brave-tab-inspector/     # Tab audio + same-site grouping
│   ├── manifest.json
│   ├── popup.html
│   └── popup.js
└── chatgpt-collapser/       # Collapse ChatGPT responses; click prompt to expand
    ├── manifest.json
    ├── content.js
    └── content.css
```

## Development Conventions

- **Manifest version:** V3 (required for all new extensions)
- **No build step** — plain HTML/CSS/JS only; avoid bundlers unless complexity demands it
- **No background service workers** unless the feature genuinely requires persistent state
- **Permissions:** request the minimum needed; prefer `tabs` over host permissions where possible
- **No external dependencies** — extensions must work fully offline

## Loading / Testing in Brave

1. Go to `brave://extensions`
2. Enable **Developer mode**
3. **Load unpacked** → select the extension subdirectory
4. After editing files, click the **refresh icon** on the extension card (no need to reload Brave)

## Adding a New Extension

1. Create a new subdirectory under `BraveExtensions/`
2. Add `manifest.json`, and whatever UI/logic files are needed
3. Document it in `myExtensions.md`
4. Add it to the structure diagram above

## Extensions

### brave-tab-inspector
Popup that shows tabs playing audio and groups tabs by domain.
- Entry point: `popup.html` / `popup.js`
- APIs used: `chrome.tabs.query`, `chrome.tabs.update`, `chrome.windows.update`
- No background script, no storage, no network requests

### chatgpt-collapser
Content script that collapses ChatGPT responses; click a user prompt to toggle its response.
- Entry point: `content.js` + `content.css` (injected into `https://chatgpt.com/*`)
- APIs used: DOM MutationObserver, no Chrome extension APIs
- No background script, no storage, no network requests, no permissions
