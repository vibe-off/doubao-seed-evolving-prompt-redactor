import { Languages, ShieldAlert } from "lucide-react";
import type { Locale } from "../i18n";

interface Props {
  tagline: string;
  hint: string;
  locale: Locale;
  onToggleLocale: () => void;
}

export function Header({ tagline, hint, locale, onToggleLocale }: Props) {
  return (
    <header className="sticky top-0 z-20 border-b border-amber-500/10 bg-[#0d1117]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-md border border-amber-500/30 bg-amber-500/10 text-amber-400 shadow-[0_0_20px_-8px_rgba(240,160,64,0.6)]">
            <ShieldAlert size={18} strokeWidth={2.2} />
          </div>
          <div className="leading-tight">
            <h1 className="font-mono text-[15px] font-semibold tracking-tight text-[#e6edf3]">
              redact<span className="text-amber-400">-o-</span>matic
            </h1>
            <p className="font-mono text-[11px] text-zinc-500">{tagline}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleLocale}
            title={locale === "en" ? "Switch to 中文" : "Switch to English"}
            className="flex items-center gap-1.5 rounded border border-zinc-800 bg-zinc-900/40 px-2 py-1 font-mono text-[11px] uppercase tracking-wider text-zinc-400 transition hover:border-amber-500/40 hover:text-amber-300"
          >
            <Languages size={12} />
            {locale === "en" ? "EN" : "中"}
          </button>
          <div className="hidden items-center gap-2 font-mono text-[11px] text-zinc-500 sm:flex">
            <span className="rounded border border-zinc-700/70 bg-zinc-800/40 px-1.5 py-0.5 text-zinc-300">
              ⌘↵
            </span>
            <span>{hint}</span>
          </div>
        </div>
      </div>
    </header>
  );
}
