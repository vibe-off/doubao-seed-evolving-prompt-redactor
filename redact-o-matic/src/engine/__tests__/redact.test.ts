import { describe, it, expect } from "vitest";
import { redact, defaultDetectors } from "../index";
import { SAMPLE_TEXT } from "../../utils/sample";

const allOn = () => {
  const enabled: Record<string, boolean> = {};
  for (const d of defaultDetectors()) enabled[d.id] = true;
  return enabled;
};

describe("redact engine", () => {
  it("replaces an OpenAI API key with a placeholder", () => {
    const input = "sk-proj-abcDEF1234567890XYZqwertyuiopASDFGHJKLzxcvbnm";
    const out = redact(input, {
      enabled: allOn(),
      placeholder: "[REDACTED_{label}_{n}]",
      preserveTail: false,
    });
    expect(out.output).not.toContain("sk-proj");
    expect(out.spans.length).toBeGreaterThan(0);
  });

  it("detects Bearer tokens", () => {
    const input = 'Authorization: Bearer abcdef1234567890ABCDEFGH';
    const out = redact(input, {
      enabled: allOn(),
      placeholder: "[X]",
      preserveTail: false,
    });
    expect(out.output).not.toContain("abcdef1234567890ABCDEFGH");
    expect(out.counts.bearerToken).toBeGreaterThanOrEqual(1);
  });

  it("detects JWTs", () => {
    const input =
      "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIn0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c";
    const out = redact(input, {
      enabled: allOn(),
      placeholder: "[JWT]",
      preserveTail: false,
    });
    expect(out.counts.jwt).toBe(1);
    expect(out.output).toContain("[JWT]");
  });

  it("detects AWS access keys", () => {
    const input = "AKIAIOSFODNN7EXAMPLE";
    const out = redact(input, {
      enabled: allOn(),
      placeholder: "[AWS]",
      preserveTail: false,
    });
    expect(out.counts.awsKey).toBe(1);
    expect(out.output).toBe("[AWS]");
  });

  it("detects emails", () => {
    const input = "contact jane.doe+tag@example.co.uk for info";
    const out = redact(input, {
      enabled: allOn(),
      placeholder: "[EMAIL]",
      preserveTail: false,
    });
    expect(out.counts.email).toBeGreaterThanOrEqual(1);
    expect(out.output).not.toContain("jane.doe");
  });

  it("passes Luhn and catches 4111 cards but rejects invalid numbers", () => {
    const valid = redact("4111 1111 1111 1111", {
      enabled: allOn(),
      placeholder: "[CC]",
      preserveTail: false,
    });
    expect(valid.counts.creditCard).toBe(1);

    const invalid = redact("4111 1111 1111 1112", {
      enabled: allOn(),
      placeholder: "[CC]",
      preserveTail: false,
    });
    expect(invalid.counts.creditCard ?? 0).toBe(0);
  });

  it("detects SSNs", () => {
    const out = redact("ssn: 078-05-1120", {
      enabled: allOn(),
      placeholder: "[SSN]",
      preserveTail: false,
    });
    expect(out.counts.ssn).toBe(1);
  });

  it("detects passwords after password:/=", () => {
    const out = redact('password = "h0rs3-battery!"', {
      enabled: allOn(),
      placeholder: "[PWD]",
      preserveTail: false,
    });
    expect(out.output).not.toContain("h0rs3-battery");
    expect(out.counts.password).toBe(1);
  });

  it("redacts secrets in URL query params", () => {
    const out = redact(
      "https://hooks.example.com/ingest?token=abc123secret&user=jane",
      {
        enabled: allOn(),
        placeholder: "[X]",
        preserveTail: false,
      },
    );
    expect(out.output).not.toContain("abc123secret");
    expect(out.counts.urlSecret).toBe(1);
  });

  it("redacts private key blocks", () => {
    const input =
      "-----BEGIN RSA PRIVATE KEY-----\nABCD\nEFGH\n-----END RSA PRIVATE KEY-----";
    const out = redact(input, {
      enabled: allOn(),
      placeholder: "[PK]",
      preserveTail: false,
    });
    expect(out.counts.privateKey).toBe(1);
    expect(out.output).not.toContain("ABCD");
  });

  it("preserve tail keeps last 4 characters", () => {
    const out = redact("AKIAIOSFODNN7EXAMPLE", {
      enabled: allOn(),
      placeholder: "[X]",
      preserveTail: true,
    });
    expect(out.output).toMatch(/\*+MPLE$/);
  });

  it("custom words are redacted literally and escaped", () => {
    const out = redact("my-project-name uses foo.bar+baz", {
      enabled: { ...allOn(), custom: true },
      placeholder: "[CUSTOM]",
      preserveTail: false,
      customWords: ["my-project-name", "foo.bar+baz"],
    });
    expect(out.output).toContain("[CUSTOM]");
    expect(out.output).not.toContain("my-project-name");
    expect(out.output).not.toContain("foo.bar+baz");
  });

  it("disabling a category skips that detector", () => {
    const out = redact("jane@example.com", {
      enabled: { ...allOn(), email: false },
      placeholder: "[X]",
      preserveTail: false,
    });
    expect(out.counts.email ?? 0).toBe(0);
    expect(out.output).toContain("jane@example.com");
  });

  it("leaves plain text untouched", () => {
    const text = "The quick brown fox jumps over 123 lazy dogs.";
    const out = redact(text, {
      enabled: allOn(),
      placeholder: "[X]",
      preserveTail: false,
    });
    expect(out.output).toBe(text);
    expect(out.spans).toHaveLength(0);
  });

  it("handles empty input", () => {
    const out = redact("", {
      enabled: allOn(),
      placeholder: "[X]",
      preserveTail: false,
    });
    expect(out.output).toBe("");
    expect(out.spans).toHaveLength(0);
  });

  it("detects a realistic demo sample across multiple categories", () => {
    const out = redact(SAMPLE_TEXT, {
      enabled: allOn(),
      placeholder: "[REDACTED_{label}_{n}]",
      preserveTail: false,
    });
    expect(out.counts.apiKey).toBeGreaterThanOrEqual(2);
    expect(out.counts.awsKey).toBeGreaterThanOrEqual(1);
    expect(out.counts.bearerToken).toBeGreaterThanOrEqual(1);
    expect(out.counts.jwt).toBe(1);
    expect(out.counts.email).toBeGreaterThanOrEqual(1);
    expect(out.counts.creditCard).toBeGreaterThanOrEqual(1);
    expect(out.counts.ssn).toBe(1);
    expect(out.counts.urlSecret).toBeGreaterThanOrEqual(1);
    expect(out.counts.privateKey).toBe(1);
    expect(out.output).not.toContain("SuperSecretP");
  });
});
