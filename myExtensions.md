# My Brave Extensions

A collection of custom Brave browser extensions.

---

## Tab Inspector

**Location:** `BraveExtensions/brave-tab-inspector/`

A lightweight popup extension for managing tabs across sessions.

### Features

- **Playing Audio** — lists all tabs currently outputting audio; click any to jump to it
- **Same-Site Tabs** — groups open tabs by domain (only shows domains with 2+ tabs), sorted by count; click any to switch to it

### Installation

1. Go to `brave://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select the `brave-tab-inspector/` folder

### Permissions

- `tabs` — read tab titles, URLs, and audio state; no host permissions, no background scripts

---

## ChatGPT Response Collapser

**Location:** `BraveExtensions/chatgpt-collapser/`

Collapses all ChatGPT assistant responses so you can scan your prompts at a glance. Click any prompt to expand or collapse its response. A floating toolbar offers "Collapse All" / "Expand All" controls.

### Features

- **Auto-collapse on load** — all responses in an existing conversation are collapsed when the page loads
- **Click-to-toggle** — click any user prompt to expand or collapse the response immediately below it; a ▶/▼ indicator shows current state
- **Collapse All / Expand All** — floating buttons (top-right) to operate all responses at once
- **SPA-aware** — uses a MutationObserver to handle new messages and conversation navigation without a page reload
- **Streaming-safe** — responses that are still being generated are left visible; they collapse after the next `init` cycle

### Installation

1. Go to `brave://extensions`
2. Enable **Developer mode** (top-right toggle)
3. Click **Load unpacked** and select the `chatgpt-collapser/` folder

### Permissions

- No special permissions required — content script scoped to `https://chatgpt.com/*`; no host permissions, no background script, no storage, no network requests

---

<!-- Add future extensions below this line in the same format -->
