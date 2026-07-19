## 1. Architecture Design

100% client-side single-page React app. No backend, no network calls at runtime (dependencies are installed locally at build time). All redaction logic is pure TS running in the browser.

```mermaid
flowchart LR
    subgraph "Browser"
        UI["React UI (TSX + Tailwind)"]
        Store["Zustand store<br/>inputText / enabledRules / placeholder"]
        Engine["Redaction engine<br/>(pure TS, well-tested)"]
        Clip["navigator.clipboard"]
    end
    UI --> Store
    Store --> Engine
    Engine --> UI
    UI --> Clip
```

## 2. Technology Description

- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS + zustand (state) + lucide-react (icons)
- **Initialization**: `vite-init` react-ts template
- **Backend**: None. All work happens in the browser.
- **Testing**: Vitest for the redaction engine unit tests (engine is pure, no DOM needed)
- **Fonts**: `@fontsource/jetbrains-mono` loaded locally
- **Styling**: Tailwind with a custom `amber` accent and dark-only `slate` palette

## 3. Route Definitions

| Route | Purpose |
|-------|---------|
| `/` | The only page — the Redactor |

(No router needed in practice; the app is a single view.)

## 4. Core Module Definitions (TypeScript)

```ts
// Detector category identifiers
type Category =
  | 'apiKey'
  | 'awsKey'
  | 'bearerToken'
  | 'jwt'
  | 'password'
  | 'privateKey'
  | 'email'
  | 'creditCard'
  | 'phone'
  | 'ssn'
  | 'ipAddress'
  | 'urlSecret'
  | 'custom';

interface Detector {
  id: Category;
  label: string;            // human label, e.g. "API key"
  regex: RegExp;            // detection pattern
  replace: (match: string, ctx: ReplaceCtx) => string;
}

interface ReplaceCtx {
  index: number;            // N-th replacement overall (for [REDACTED_1])
  preserveTail: boolean;    // keep last 4 chars
  placeholder: string;      // template, e.g. "[REDACTED_{n}]"
  categoryLabel: string;
}

interface RedactionSpan {
  start: number;
  end: number;
  text: string;             // original matched text
  replacement: string;
  category: Category;
  label: string;
}

interface RedactResult {
  output: string;
  spans: RedactionSpan[];
  counts: Record<Category, number>;
}
```

Public API of the engine:

```ts
function redact(input: string, opts: RedactOptions): RedactResult;
function defaultDetectors(): Detector[];
```

## 5. Redaction Engine Design

- Detectors run **independently** against the input; their matches are collected, then merged via interval-overlap resolution (longer matches win; ties broken by earliest start).
- Replacement supports two modes:
  1. **Full placeholder**: `[REDACTED_API_KEY_1]`
  2. **Preserve tail**: `sk-****Wxyz` (keeps last 4 of the matched secret — useful when debugging which key leaked without revealing it).
- Custom words are compiled into an additional regex with escaping, OR'd together.
- The engine is pure and side-effect free so it can be unit tested exhaustively.

### Detector coverage

| Category | Pattern summary |
|----------|-----------------|
| `apiKey` | Generic `sk-...` / long high-entropy alnum strings (32–64 chars) assigned to common env-key names (e.g. `OPENAI_API_KEY=...`, `ANTHROPIC_API_KEY=...`) |
| `awsKey` | `AKIA[0-9A-Z]{16}` and similar `ASIA`/`AGPA` prefixes; secret access keys captured as `aws_secret_access_key\s*=\s*['"]?[A-Za-z0-9/+=]{40}` |
| `bearerToken` | `Bearer\s+[A-Za-z0-9._-]{20,}` (Authorization header) |
| `jwt` | `eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+` |
| `password` | `password\s*[:=]\s*\S+`, `passwd=...`, `pwd=...` (case-insensitive) |
| `privateKey` | `-----BEGIN (RSA |OPENSSH |EC |DSA |PGP )?PRIVATE KEY-----` blocks |
| `email` | RFC-5322-ish email regex |
| `creditCard` | 13–19 digit PAN (Visa/MC/Amex/Discover) with separators; Luhn check |
| `phone` | US/international phone heuristics (E.164 + common formatted) |
| `ssn` | `\d{3}-\d{2}-\d{4}` |
| `ipAddress` | IPv4 (`v4`) + IPv6-like `v6` addresses |
| `urlSecret` | URL query params with names like `token`, `key`, `secret`, `api_key`, `password`, `signature`, `sig` |
| `custom` | user-supplied literal strings (escaped) |

## 6. File / Directory Layout

```
src/
  components/
    Header.tsx
    TextPane.tsx
    OutputPane.tsx
    CategoryChips.tsx
    AdvancedPanel.tsx
    Footer.tsx
    CopyButton.tsx
  hooks/
    useRedaction.ts        // wires store → engine, returns RedactResult
  store/
    useAppStore.ts         // zustand: input, toggles, placeholder, preserveTail, customWords
  engine/
    detectors.ts           // Detector[] + builders
    redact.ts              // redact(), merge logic
    index.ts
  utils/
    clipboard.ts
    sample.ts              // demo text
  App.tsx
  main.tsx
  index.css
```

## 7. Testing

Vitest unit tests under `src/engine/__tests__/`:

- Each detector matches its intended secrets and avoids obvious false positives.
- Overlap merging handles nested/juxtaposed matches deterministically.
- Placeholder templating (`{n}`, `{label}`, preserve tail) behaves as documented.
- Custom words are literal-escaped.
- The demo sample produces a complete, valid `RedactResult` with counts for every expected category.

Run with `pnpm test`; also `pnpm run check` (TypeScript) before commit.
