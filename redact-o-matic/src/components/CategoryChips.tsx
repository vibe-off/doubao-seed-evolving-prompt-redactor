import { defaultDetectors } from "../engine";
import { useAppStore } from "../store/useAppStore";
import type { Category } from "../engine/types";
import type { RedactResult } from "../engine";
import type { TFn } from "../i18n/types";

interface Props {
  result: RedactResult;
  labels: Record<string, string>;
  t: TFn;
}

const ORDER: Category[] = [
  "apiKey",
  "bearerToken",
  "awsKey",
  "jwt",
  "password",
  "privateKey",
  "email",
  "creditCard",
  "ssn",
  "phone",
  "ipAddress",
  "urlSecret",
  "custom",
];

export function CategoryChips({ result, labels, t }: Props) {
  const enabled = useAppStore((s) => s.enabled);
  const toggle = useAppStore((s) => s.toggleCategory);
  const resetDefaults = useAppStore((s) => s.resetDefaults);

  const detectors = defaultDetectors();

  const allEnabled = ORDER.every((c) => enabled[c]);

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {ORDER.map((cat) => {
        const det = detectors.find((d) => d.id === cat);
        if (!det) return null;
        const count = result.counts[cat] ?? 0;
        const on = enabled[cat];
        const displayLabel = labels[cat] ?? det.label;
        return (
          <button
            key={cat}
            type="button"
            onClick={() => toggle(cat)}
            title={`${on ? t("chip.toggleTipDisable") : t("chip.toggleTipEnable")} ${displayLabel} ${t("chip.toggleTail")}`}
            className={`group inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] transition ${
              on
                ? count > 0
                  ? "border-amber-500/40 bg-amber-500/10 text-amber-200"
                  : "border-zinc-700 bg-zinc-800/40 text-zinc-300 hover:border-zinc-600"
                : "border-zinc-800 bg-transparent text-zinc-600 line-through hover:text-zinc-400"
            }`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                !on
                  ? "bg-zinc-700"
                  : count > 0
                    ? "bg-amber-400 shadow-[0_0_6px_rgba(240,160,64,0.7)]"
                    : "bg-zinc-500"
              }`}
            />
            {displayLabel}
            <span
              className={`tabular-nums ${
                on && count > 0 ? "text-amber-300" : "text-zinc-500"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
      <button
        type="button"
        onClick={resetDefaults}
        disabled={allEnabled}
        className="ml-1 rounded border border-zinc-800 px-2 py-1 font-mono text-[11px] text-zinc-500 transition hover:border-zinc-700 hover:text-zinc-300 disabled:cursor-not-allowed disabled:opacity-30"
      >
        {t("chips.reset")}
      </button>
    </div>
  );
}
