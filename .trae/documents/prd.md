## 1. Product Overview

**Redact-o-Matic** — a dead-simple, browser-based tool for stripping secrets out of text before you paste it into an LLM. Paste a prompt, get back a sanitized version where API keys, passwords, tokens, PII, and other sensitive bits are replaced with safe placeholders. Everything runs client-side; nothing ever leaves your browser.

- Target users: developers, analysts, and anyone pasting logs/prompts/code into ChatGPT, Claude, Gemini, etc.
- Value: one-click privacy — "vibe coding" pragmatism à la Simon Willison: a single page, instant feedback, zero setup, clipboard-first workflow.

## 2. Core Features

### 2.1 Feature Module

1. **Redactor (single page app)** — the entire product. Input area, output area, live redaction, copy button, detected-secrets breakdown.

### 2.2 Page Details

| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Redactor | Input Pane | Large monospace textarea for pasting raw text; live character/line count; sample "load demo" button |
| Redactor | Output Pane | Read-only result pane with highlighted redactions; one-click Copy button; diff toggle |
| Redactor | Secret Tally | Inline chips listing each detected category (API Key, Password, JWT, Email, Credit Card, IP, Bearer token, Secret URL param, AWS key, Private key block, Phone, SSN, etc.) with count |
| Redactor | Rule Controls | Toggle switches per category to enable/disable detectors; custom placeholder pattern editor (e.g. `[REDACTED_N]` vs `__SECRET__`); "Preserve format length" option (e.g. `sk-****1234`) |
| Redactor | Custom Words | Text input for user-supplied extra strings/patterns to redact (pipe-separated) |
| Redactor | Footer | Tiny "100% in-browser, no network" reassurance + keyboard shortcut hint (Cmd/Ctrl+Enter to copy) |

## 3. Core Process

User opens the page → pastes sensitive text → detectors run instantly on every keystroke → redactions render with color highlights and a categorized count → user tweaks toggles/custom words if needed → user clicks Copy (or hits Cmd+Enter) → sanitized text is on the clipboard → user pastes into their LLM of choice.

```mermaid
flowchart TD
    "Open page" --> "Paste raw text"
    "Paste raw text" --> "Run detectors on input"
    "Run detectors on input" --> "Render sanitized output + secret chips"
    "Render sanitized output + secret chips" --> "Toggle categories or add custom words"
    "Toggle categories or add custom words" --> "Run detectors on input"
    "Render sanitized output + secret chips" --> "Click Copy / Cmd+Enter"
    "Click Copy / Cmd+Enter" --> "Sanitized text on clipboard"
```

## 4. User Interface Design

### 4.1 Design Style

- **Vibe**: utilitarian-chic, terminal-inspired — the kind of tool a power user bookmarks. Think Simon Willison's *datasette* / *llm* pages: understated, dense-but-readable, no marketing fluff, a tiny splash of color to signal state.
- **Palette**: near-black `#0d1117` canvas (GitHub dark), bone-white `#e6edf3` text, single warm amber accent `#f0a040` for "detected secret" highlights, green `#3fb950` for success, muted slate for chrome.
- **Typography**: JetBrains Mono / IBM Plex Mono for everything (both headings and body) — this is a text tool; monospace is the point. Pair a heavier weight for the header with regular for body.
- **Buttons**: flat, subtle border, 4px radius, instant hover state, keyboard-style keycap hints for shortcuts.
- **Layout**: single split-pane (input left, output right) on desktop; stacked on mobile. Sticky header (logo + title + tiny tagline); sticky footer with copy button and settings.
- **Iconography**: lucide-react, minimal — shield-alert, copy, check, sliders-horizontal, trash-2, sparkle.

### 4.2 Page Design Overview

| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Redactor | Header | Inline shield logo, "Redact-o-Matic" in semibold mono, tagline "Paste secrets in. Get safe text out.", right-aligned settings gear |
| Redactor | Input Pane | Label "Paste your prompt / log / code" with line/char counters, monospace textarea with 14px text, soft focus ring, faint "Load demo" ghost button in the top-right of the pane |
| Redactor | Output Pane | Label "Sanitized output" with redaction count, read-only `<pre>` overlay where replaced spans are `<mark>` with amber bg + bottom wavy underline, Copy button (icon + label) that flips to a checkmark on success |
| Redactor | Detector Toggles | Row of compact chips (one per category) with a dot showing live count; clicking disables/enables that rule; "Restore defaults" link |
| Redactor | Advanced | Collapsible `<details>` panel: placeholder template input, "preserve tail" toggle, custom words textarea |
| Redactor | Footer | Left: tiny "Everything runs in your browser. Nothing is sent anywhere." Right: shortcut hint `⌘↵  Copy` |

### 4.3 Responsiveness

- Desktop-first split panes at `≥900px`; below that panes stack vertically (input then output then controls).
- Touch: larger tap targets on toggles and Copy button; textarea auto-grows up to 40vh.
- Copy button fixed to bottom of viewport on mobile for thumb-reach.

### 4.4 Micro-interactions

- As user types, newly detected secrets flash a brief amber pulse before settling.
- Copy click: button morphs to a check + "Copied!" in green, then fades back after 1.2s.
- Toggling a category instantly re-runs redaction with a 120ms opacity cross-fade.
- "Load demo" button populates the input with a realistic mixed sample (curl command with Bearer token, AWS key, email, credit card) so the tool immediately demonstrates its value.
