# redact-o-matic

> Strip secrets out of a prompt *before* it leaves your machine.

English · [简体中文](./README.zh-CN.md)

A tiny, 100 % in‑browser utility for redacting API keys, tokens, passwords,
emails, credit‑cards and other "please don't paste me into an LLM" strings.
Paste on the left, copy safe text on the right. **Nothing is ever sent to a
server.** Think of it as a Simon Willison–style single‑purpose tool with a
terminal‑chic coat of paint.

![screenshot placeholder](public/favicon.svg)

## Live

→ https://vibe-off.github.io/doubao-seed-evolving-prompt-redactor/

## Features

- 🛡️ **Zero network calls.** All redaction runs locally in your browser.
- ⚡ **Live redaction** as you type, with per‑category match counts.
- 🔎 **Highlight mode** paints each redacted span so you can audit what was stripped.
- 🧩 **13 built‑in detectors** – API keys (`sk-…`, OpenAI/Anthropic/Google/GH/Slack),
  AWS access keys, Bearer tokens, JWTs, passwords (`password=`/URL credentials),
  PEM private‑key blocks, emails, Luhn‑validated credit cards, SSNs, phone
  numbers, public IPv4s, secret URL query params, plus free‑form **custom words**.
- 🎚️ **Toggle any detector on/off**, reset to defaults in one click.
- ✍️ **Customizable placeholder** with `{n}` and `{label}` tokens.
- #️⃣ **Preserve last‑4 mode** (`sk-proj-…xYzw`) for identifying which key leaked
  without revealing it.
- ⌨️ **`⌘/Ctrl + Enter`** copies sanitized output.
- 🌐 **English / 中文** switch in the header (persisted in `localStorage`).
- 📱 Responsive split pane on desktop, stacked on mobile.

## Develop

```bash
npm install
npm run dev       # start Vite dev server
npm run check     # TypeScript type check
npm run build     # production build to dist/
npm run test      # run vitest unit tests for the redaction engine
```

## Tech

React 18 + TypeScript + Vite + Tailwind CSS + zustand, JetBrains Mono for the
terminal look, lucide‑react for icons. The redaction engine is a small, pure
TS module in `src/engine/` — fully unit‑tested and framework‑agnostic.

## How the engine works

Every detector owns a regex (and optionally a `replace` function that can
decide, per‑match, whether to actually redact — e.g. the credit‑card rule runs
a Luhn check first). All detectors run independently over the input, their
matches are collected, then merged by interval overlap (longest match wins;
ties broken by earliest start). Spans whose `replace` returns the original
text are passed through untouched. Replacements support two modes:

1. **Full placeholder** – `[REDACTED_API_key_1]` (configurable template).
2. **Preserve tail** – keeps the last 4 characters (`********wxyz`).

## License

MIT. Built with vibes, inspired by [simonw](https://simonwillison.net/).
