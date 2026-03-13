# BraveExtensions

Custom Brave browser extensions for personal use. Brave is Chromium-based, so all extensions use standard Chrome Extension APIs and Manifest V3.

## Extensions

### Tab Inspector

> `brave-tab-inspector/`

A lightweight popup that helps manage tabs across a busy browser session.

**Features:**
- Lists all tabs currently playing audio — click any to jump to it
- Groups open tabs by domain (only domains with 2+ tabs), sorted by count — click any to switch

**Permissions:** `tabs` only — no host permissions, no background script, no network requests

---

### ChatGPT Response Collapser

> `chatgpt-collapser/`

A content script injected into `chatgpt.com` that collapses all assistant responses so you can scan your prompts at a glance.

**Features:**
- All responses are collapsed automatically when a conversation loads
- Click any user prompt to expand or collapse its response (▶/▼ indicator shows state)
- Floating **Collapse All / Expand All** buttons in the top-right corner
- SPA-aware — handles new messages and conversation navigation without a page reload
- Streaming-safe — responses being generated are left visible

**Permissions:** None — content script scoped to `https://chatgpt.com/*`

---

## Installation

1. Go to `brave://extensions`
2. Enable **Developer mode** (toggle, top-right)
3. Click **Load unpacked** and select the extension's subdirectory (e.g. `brave-tab-inspector/`)
4. After editing files, click the **refresh icon** on the extension card — no need to restart Brave

## Development

- Manifest V3 throughout
- No build step — plain HTML/CSS/JS only
- No external dependencies — extensions work fully offline
- No background service workers unless genuinely needed
