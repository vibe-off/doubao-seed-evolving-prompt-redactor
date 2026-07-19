import { Settings2 } from "lucide-react";
import { useAppStore, DEFAULT_PLACEHOLDER } from "../store/useAppStore";
import type { TFn } from "../i18n/types";

interface Props {
  t: TFn;
}

export function AdvancedPanel({ t }: Props) {
  const placeholder = useAppStore((s) => s.placeholder);
  const preserveTail = useAppStore((s) => s.preserveTail);
  const customWordsRaw = useAppStore((s) => s.customWordsRaw);
  const setPlaceholder = useAppStore((s) => s.setPlaceholder);
  const setPreserveTail = useAppStore((s) => s.setPreserveTail);
  const setCustomWordsRaw = useAppStore((s) => s.setCustomWordsRaw);

  return (
    <details className="group rounded-lg border border-zinc-800 bg-[#0a0d13] p-0 open:pb-3">
      <summary className="flex cursor-pointer list-none items-center gap-2 px-3 py-2 font-mono text-[11px] uppercase tracking-wider text-zinc-400 hover:text-zinc-200">
        <Settings2 size={12} className="transition group-open:rotate-90" />
        <span>{t("advanced.title")}</span>
        <span className="ml-auto text-[10px] normal-case text-zinc-600">
          {t("advanced.subtitle")}
        </span>
      </summary>
      <div className="mt-2 grid gap-3 px-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
            {t("advanced.placeholder")}
          </span>
          <input
            type="text"
            value={placeholder}
            onChange={(e) => setPlaceholder(e.target.value)}
            className="rounded border border-zinc-800 bg-[#0d1117] px-2 py-1.5 font-mono text-[12px] text-zinc-200 focus:border-amber-500/60 focus:outline-none"
          />
          <span className="font-mono text-[10px] text-zinc-600">
            {t("advanced.placeholderHelp")}{" "}
            <code className="text-zinc-400">{DEFAULT_PLACEHOLDER}</code>
          </span>
        </label>
        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10.5px] uppercase tracking-wider text-zinc-500">
            {t("advanced.customWords")}
          </span>
          <textarea
            value={customWordsRaw}
            onChange={(e) => setCustomWordsRaw(e.target.value)}
            rows={2}
            placeholder={t("advanced.customWordsPlaceholder")}
            className="resize-none rounded border border-zinc-800 bg-[#0d1117] px-2 py-1.5 font-mono text-[12px] text-zinc-200 focus:border-amber-500/60 focus:outline-none"
          />
          <span className="font-mono text-[10px] text-zinc-600">
            {t("advanced.customWordsHelp")}
          </span>
        </label>
        <label className="flex flex-wrap items-center gap-2 sm:col-span-2">
          <input
            type="checkbox"
            checked={preserveTail}
            onChange={(e) => setPreserveTail(e.target.checked)}
            className="h-3.5 w-3.5 accent-amber-500"
          />
          <span className="font-mono text-[12px] text-zinc-300">
            {t("advanced.preserveTail")}
          </span>
          <span className="font-mono text-[10px] text-zinc-600">
            {t("advanced.preserveTailHelp")}
          </span>
        </label>
      </div>
    </details>
  );
}
