import type { TFn } from "../i18n/types";

interface Props {
  t: TFn;
}

export function Footer({ t }: Props) {
  return (
    <footer className="mt-6 border-t border-zinc-800/80 px-4 py-3 font-mono text-[10.5px] text-zinc-600 sm:px-6">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
        <p>{t("app.footer.local")}</p>
        <p className="flex items-center gap-2">{t("app.footer.sign")}</p>
      </div>
    </footer>
  );
}
