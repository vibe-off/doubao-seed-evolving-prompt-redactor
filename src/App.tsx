import { useRef } from "react";
import { Header } from "./components/Header";
import { TextPane } from "./components/TextPane";
import { OutputPane } from "./components/OutputPane";
import { CategoryChips } from "./components/CategoryChips";
import { AdvancedPanel } from "./components/AdvancedPanel";
import { Footer } from "./components/Footer";
import { useRedaction } from "./hooks/useRedaction";
import { useAppStore } from "./store/useAppStore";
import { LABELS, en, zh } from "./i18n";
import type { TFn } from "./i18n/types";

function App() {
  const { result, locale } = useRedaction();
  const setLocale = useAppStore((s) => s.setLocale);
  const copyRef = useRef<(() => void) | null>(null);

  const toggleLocale = () => setLocale(locale === "en" ? "zh" : "en");

  const dict = locale === "zh" ? zh : en;
  const tr: TFn = (key, fallback) => dict[key] ?? fallback ?? key;
  const labels = LABELS[locale];

  return (
    <div className="min-h-screen bg-[#0d1117] text-[#e6edf3]">
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(240,160,64,0.08),transparent_55%)]"
      />
      <div className="relative flex min-h-screen flex-col">
        <Header
          tagline={tr("app.tagline")}
          hint={tr("app.cmdHint")}
          locale={locale}
          onToggleLocale={toggleLocale}
        />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-5 sm:px-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-mono text-[13px] text-zinc-300">
                <span className="text-amber-400">$</span> {tr("app.cmd.cli")}
              </h2>
              <p className="mt-0.5 font-mono text-[11px] text-zinc-500">
                {tr("app.subtitle")}
              </p>
            </div>
            <CategoryChips result={result} labels={labels} t={tr} />
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            <TextPane t={tr} onCmdEnter={() => copyRef.current?.()} />
            <OutputPane result={result} t={tr} copyRef={copyRef} />
          </div>

          <div className="mt-4">
            <AdvancedPanel t={tr} />
          </div>
        </main>
        <Footer t={tr} />
      </div>
    </div>
  );
}

export default App;
