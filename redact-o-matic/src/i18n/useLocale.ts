import { useCallback, useEffect, useMemo, useState } from "react";
import {
  dicts,
  LABELS,
  LOCALE_STORAGE_KEY,
  type Locale,
} from "./dict";

export function detectInitial(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
  if (stored === "en" || stored === "zh") return stored;
  const lang = window.navigator.language.toLowerCase();
  return lang.startsWith("zh") ? "zh" : "en";
}

export function useLocale() {
  const [locale, setLocaleState] = useState<Locale>(() => detectInitial());

  useEffect(() => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
    const t = dicts[locale];
    document.title = t["html.title"] ?? document.title;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t["html.desc"] ?? "");
  }, [locale]);

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const toggle = useCallback(
    () => setLocaleState((l) => (l === "en" ? "zh" : "en")),
    [],
  );

  const t = useCallback(
    (key: string, fallback?: string) =>
      dicts[locale][key] ?? fallback ?? key,
    [locale],
  );

  const labels = useMemo(() => LABELS[locale], [locale]);

  return { locale, setLocale, toggle, t, labels };
}
