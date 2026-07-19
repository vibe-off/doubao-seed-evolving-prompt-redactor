import type { Detector, ReplaceCtx } from "./types";

const KEY_NAME_RE =
  "(?:api[_-]?key|apikey|secret|token|access[_-]?key|auth|credentials|client[_-]?secret|openai_api_key|anthropic_api_key|gemini_api_key|cohere_api_key|hf_token|huggingface_token)";

const longHighEntropy = (): RegExp =>
  /\b(?:sk|sk-live|sk-test|rk|pk|ey)[-_A-Za-z0-9]{20,}\b/g;

export function defaultDetectors(): Detector[] {
  return [
    {
      id: "privateKey",
      label: "Private key",
      regex:
        /-----BEGIN (?:RSA |OPENSSH |EC |DSA |PGP |ENCRYPTED )?PRIVATE KEY-----[\s\S]*?-----END (?:RSA |OPENSSH |EC |DSA |PGP |ENCRYPTED )?PRIVATE KEY-----/g,
    },
    {
      id: "bearerToken",
      label: "Bearer token",
      regex: /\bBearer\s+[A-Za-z0-9._~+/=-]{20,}/gi,
    },
    {
      id: "jwt",
      label: "JWT",
      regex: /\beyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\b/g,
    },
    {
      id: "awsKey",
      label: "AWS key",
      regex:
        /\b(?:AKIA|ASIA|AGPA|AIDA|AROA|AIPA|ANPA|ANVA|ASCA)[0-9A-Z]{16}\b/g,
    },
    {
      id: "apiKey",
      label: "API key",
      regex: (() => {
        const patterns = [
          `(?:${KEY_NAME_RE})\\s*[:=]\\s*["']?[A-Za-z0-9._~+/=-]{16,}["']?`,
          `\\bsk(?:-proj|-live|-test)?-[A-Za-z0-9_-]{16,}\\b`,
          `\\bxox[baprs]-[A-Za-z0-9-]{10,}\\b`,
          `\\bgh[pousr]_[A-Za-z0-9]{20,}\\b`,
          `\\b(?:AIza)[A-Za-z0-9_-]{35}\\b`,
        ];
        return new RegExp(patterns.join("|"), "gi");
      })(),
    },
    {
      id: "password",
      label: "Password",
      regex:
        /(?:\b(?:password|passwd|pwd|pass|secret)\b\s*[:=]\s*|[A-Za-z][A-Za-z0-9+.-]{1,20}:\/\/[^\/\s:]+:)(["']?)([^\s"'&;<>@]+)\1/gi,
      replace: (match, ctx) => {
        const m = match.match(
          /^((?:\b(?:password|passwd|pwd|pass|secret)\b\s*[:=]\s*|[A-Za-z][A-Za-z0-9+.-]{1,20}:\/\/[^\/\s:]+:))(["']?)([^\s"'&;<>@]+)(\2)/i,
        );
        if (!m) return defaultReplace(match, ctx);
        const [, prefix, quote, value] = m;
        return prefix + quote + coreReplace(value, ctx) + quote;
      },
    },
    {
      id: "urlSecret",
      label: "Secret in URL",
      regex:
        /([?&](?:token|key|secret|api_key|apikey|password|passwd|pwd|access_token|refresh_token|signature|sig|auth)=)([^&\s#"']+)/gi,
      replace: (match, ctx) => {
        const m = match.match(/^([?&][^=]+=)([^&\s#"']+)$/i);
        if (!m) return defaultReplace(match, ctx);
        return m[1] + coreReplace(m[2], ctx);
      },
    },
    {
      id: "email",
      label: "Email",
      regex: /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g,
    },
    {
      id: "creditCard",
      label: "Credit card",
      regex:
        /(?<!\d)(?:\d{4}[- ]\d{4}[- ]\d{4}[- ]\d{1,7}|\d{13,19})(?!\d)/g,
      replace: (match, ctx) => {
        const digits = match.replace(/\D/g, "");
        if (digits.length < 13 || digits.length > 19) return match;
        if (!luhnCheck(digits)) return match;
        return coreReplace(match, ctx);
      },
    },
    {
      id: "ssn",
      label: "SSN",
      regex: /\b\d{3}-\d{2}-\d{4}\b/g,
    },
    {
      id: "phone",
      label: "Phone number",
      regex:
        /(?:\+?\d{1,3}[\s.-]?)?\(?\d{3}\)?[\s.-]?\d{3}[\s.-]?\d{4}\b/g,
      replace: (match, ctx) => {
        const digits = match.replace(/\D/g, "");
        if (digits.length < 10 || digits.length > 15) return match;
        if (!/[0-9]/.test(match)) return match;
        return coreReplace(match, ctx);
      },
    },
    {
      id: "ipAddress",
      label: "IP address",
      regex: /\b(?:\d{1,3}\.){3}\d{1,3}\b/g,
      replace: (match, ctx) => {
        const parts = match.split(".").map(Number);
        const valid = parts.every((p) => p >= 0 && p <= 255);
        if (!valid) return match;
        const isPublic = parts.some((p) => p !== 10 && p !== 127);
        const isLoopback = parts[0] === 127;
        const isPrivate10 = parts[0] === 10;
        const isPrivate192 = parts[0] === 192 && parts[1] === 168;
        const isPrivate172 =
          parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31;
        if (isLoopback || isPrivate10 || isPrivate192 || isPrivate172) {
          if (!isPublic) return match;
        }
        return coreReplace(match, ctx);
      },
    },
    {
      id: "custom",
      label: "Custom",
      regex: longHighEntropy(),
    },
  ];
}

function luhnCheck(digits: string): boolean {
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = digits.charCodeAt(i) - 48;
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

export function coreReplace(match: string, ctx: ReplaceCtx): string {
  if (ctx.preserveTail && match.length >= 8) {
    const tail = match.slice(-4);
    const starLen = Math.max(4, match.length - 4);
    return "*".repeat(starLen) + tail;
  }
  return ctx.placeholder
    .replace(/\{n\}/g, String(ctx.index))
    .replace(/\{label\}/g, ctx.categoryLabel.replace(/\s+/g, "_"));
}

export function defaultReplace(match: string, ctx: ReplaceCtx): string {
  return coreReplace(match, ctx);
}

export function buildCustomDetector(words: string[]): Detector | null {
  const cleaned = words
    .map((w) => w.trim())
    .filter((w) => w.length > 0);
  if (cleaned.length === 0) return null;
  const escaped = cleaned.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  return {
    id: "custom",
    label: "Custom",
    regex: new RegExp(escaped.join("|"), "g"),
  };
}
