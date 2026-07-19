import { useEffect, useMemo, useRef, useState } from "react";
import { Check, Copy, ShieldCheck } from "lucide-react";
import { copyText } from "../utils/clipboard";
import type { RedactResult } from "../engine";
import type { TFn } from "../i18n/types";

interface Props {
  result: RedactResult;
  t: TFn;
  copyRef?: React.MutableRefObject<(() => void) | null>;
}

export function OutputPane({ result, t, copyRef }: Props) {
  const [copied, setCopied] = useState(false);
  const [showDiff, setShowDiff] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  const totalReplaced = result.spans.length;

  const doCopy = async () => {
    if (!result.output) return;
    const ok = await copyText(result.output);
    if (ok) {
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    }
  };

  useEffect(() => {
    if (copyRef) copyRef.current = doCopy;
  }, [copyRef, result.output]);

  const segments = useMemo(() => {
    if (!showDiff) return null;
    const parts: Array<{ text: string; hit?: boolean; label?: string }> = [];
    let outCursor = 0;
    const output = result.output;
    for (const s of result.spans) {
      const idx = output.indexOf(s.replacement, outCursor);
      if (idx < 0) continue;
      if (idx > outCursor) parts.push({ text: output.slice(outCursor, idx) });
      parts.push({ text: s.replacement, hit: true, label: s.label });
      outCursor = idx + s.replacement.length;
    }
    if (outCursor < output.length) parts.push({ text: output.slice(outCursor) });
    return parts;
  }, [result, showDiff]);

  return (
    <section className="flex h-full min-h-0 flex-col rounded-lg border border-zinc-800 bg-[#0a0d13] shadow-[0_0_0_1px_rgba(0,0,0,0.4)]">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500/80" />
          <span>{t("output.label")}</span>
          <span className="ml-2 rounded border border-amber-500/20 bg-amber-500/5 px-1.5 py-0.5 text-[10px] normal-case tracking-normal text-amber-300">
            {totalReplaced} {t("output.redacted")}
          </span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowDiff((v) => !v)}
            className={`rounded border px-2 py-1 font-mono text-[11px] transition ${
              showDiff
                ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
                : "border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
            }`}
            title={t(showDiff ? "output.highlightOn" : "output.highlightOff")}
          >
            {t(showDiff ? "output.highlightOn" : "output.highlightOff")}
          </button>
          <button
            type="button"
            onClick={doCopy}
            disabled={!result.output}
            className={`flex items-center gap-1.5 rounded px-2.5 py-1 font-mono text-[11px] transition ${
              copied
                ? "border border-emerald-500/40 bg-emerald-500/10 text-emerald-300"
                : "border border-amber-500/30 bg-amber-500/10 text-amber-300 hover:border-amber-500/60 hover:bg-amber-500/20"
            } disabled:cursor-not-allowed disabled:opacity-30`}
          >
            {copied ? (
              <>
                <Check size={12} strokeWidth={3} />
                {t("output.copied")}
              </>
            ) : (
              <>
                <Copy size={12} />
                {t("output.copy")}
              </>
            )}
          </button>
        </div>
      </div>
      <div className="relative flex-1 min-h-0 overflow-auto">
        {result.output ? (
          showDiff ? (
            <pre
              ref={preRef}
              className="whitespace-pre-wrap break-words p-4 font-mono text-[13px] leading-[1.55] text-zinc-200"
            >
              {segments?.map((p, i) =>
                p.hit ? (
                  <mark
                    key={i}
                    title={p.label}
                    className="rounded-sm bg-amber-500/15 px-0.5 text-amber-200 underline decoration-amber-500/50 decoration-wavy underline-offset-2"
                  >
                    {p.text}
                  </mark>
                ) : (
                  <span key={i}>{p.text}</span>
                ),
              )}
            </pre>
          ) : (
            <pre className="whitespace-pre-wrap break-words p-4 font-mono text-[13px] leading-[1.55] text-zinc-200">
              {result.output}
            </pre>
          )
        ) : (
          <div className="flex h-full min-h-[360px] flex-col items-center justify-center gap-2 p-4 text-center font-mono text-zinc-600">
            <ShieldCheck size={28} className="text-zinc-700" />
            <p className="text-[12px]">{t("output.empty")}</p>
          </div>
        )}
      </div>
      <div className="flex items-center justify-between border-t border-zinc-800 px-3 py-1.5 font-mono text-[10.5px] text-zinc-500">
        <span>
          {result.output.length.toLocaleString()} {t("output.chars")}
        </span>
        <span className="text-emerald-500/70">
          {totalReplaced === 0 ? t("output.none") : t("output.safe")}
        </span>
      </div>
    </section>
  );
}
