import { useEffect, useRef } from "react";
import { Sparkles, Trash2 } from "lucide-react";
import { useAppStore } from "../store/useAppStore";
import { SAMPLE_TEXT } from "../utils/sample";
import type { TFn } from "../i18n/types";

interface Props {
  t: TFn;
  onCmdEnter?: () => void;
}

export function TextPane({ t, onCmdEnter }: Props) {
  const input = useAppStore((s) => s.input);
  const setInput = useAppStore((s) => s.setInput);
  const loadSample = useAppStore((s) => s.loadSample);
  const ref = useRef<HTMLTextAreaElement>(null);

  const lines = input ? input.split("\n").length : 0;
  const chars = input.length;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        onCmdEnter?.();
      }
    };
    el.addEventListener("keydown", handler);
    return () => el.removeEventListener("keydown", handler);
  }, [onCmdEnter]);

  return (
    <section className="flex h-full min-h-0 flex-col rounded-lg border border-zinc-800 bg-[#0a0d13] shadow-[0_0_0_1px_rgba(0,0,0,0.4)]">
      <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-zinc-500">
          <span className="h-1.5 w-1.5 rounded-full bg-rose-500/80" />
          <span>{t("input.label")}</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => loadSample(SAMPLE_TEXT)}
            className="group flex items-center gap-1.5 rounded border border-zinc-800 bg-transparent px-2 py-1 font-mono text-[11px] text-zinc-400 transition hover:border-amber-500/40 hover:bg-amber-500/5 hover:text-amber-300"
            title={t("input.demo")}
          >
            <Sparkles size={12} />
            {t("input.demo")}
          </button>
          <button
            type="button"
            onClick={() => setInput("")}
            disabled={!input}
            className="flex items-center gap-1.5 rounded border border-zinc-800 bg-transparent px-2 py-1 font-mono text-[11px] text-zinc-400 transition hover:border-rose-500/40 hover:bg-rose-500/5 hover:text-rose-300 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:border-zinc-800 disabled:hover:bg-transparent disabled:hover:text-zinc-400"
            title={t("input.clear")}
          >
            <Trash2 size={12} />
            {t("input.clear")}
          </button>
        </div>
      </div>
      <div className="relative flex-1 min-h-0">
        <textarea
          ref={ref}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          spellCheck={false}
          placeholder={t("input.placeholder")}
          className="h-full min-h-[360px] w-full resize-none bg-transparent p-4 font-mono text-[13px] leading-[1.55] text-zinc-200 placeholder:text-zinc-600 focus:outline-none"
        />
      </div>
      <div className="flex items-center justify-between border-t border-zinc-800 px-3 py-1.5 font-mono text-[10.5px] text-zinc-500">
        <span>
          {lines.toLocaleString()} {t("input.lines")}
        </span>
        <span>
          {chars.toLocaleString()} {t("input.chars")}
        </span>
      </div>
    </section>
  );
}
