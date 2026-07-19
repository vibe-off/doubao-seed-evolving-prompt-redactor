import { useEffect, useMemo } from "react";
import { redact } from "../engine";
import { useAppStore } from "../store/useAppStore";
import { LABELS, detectInitial, type Locale } from "../i18n";

export function useRedaction() {
  const input = useAppStore((s) => s.input);
  const enabled = useAppStore((s) => s.enabled);
  const placeholder = useAppStore((s) => s.placeholder);
  const preserveTail = useAppStore((s) => s.preserveTail);
  const customWordsRaw = useAppStore((s) => s.customWordsRaw);
  const locale = useAppStore((s) => s.locale);
  const setLocale = useAppStore((s) => s.setLocale);

  useEffect(() => {
    const initial = detectInitial();
    setLocale(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const customWords = useMemo(
    () =>
      customWordsRaw
        .split(/[|\n,]/)
        .map((w) => w.trim())
        .filter((w) => w.length > 0),
    [customWordsRaw],
  );

  const result = useMemo(
    () =>
      redact(input, {
        enabled,
        placeholder: placeholder.trim() || "[REDACTED]",
        preserveTail,
        customWords,
        labelMap: LABELS[locale],
      }),
    [input, enabled, placeholder, preserveTail, customWords, locale],
  );

  return { result, locale: locale as Locale };
}
