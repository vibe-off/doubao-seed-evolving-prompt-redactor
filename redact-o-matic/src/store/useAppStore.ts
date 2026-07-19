import { create } from "zustand";
import type { Category } from "../engine/types";
import { defaultDetectors } from "../engine";
import type { Locale } from "../i18n";

export interface AppState {
  input: string;
  enabled: Record<Category, boolean>;
  placeholder: string;
  preserveTail: boolean;
  customWordsRaw: string;
  locale: Locale;
  setInput: (v: string) => void;
  toggleCategory: (c: Category) => void;
  setPlaceholder: (v: string) => void;
  setPreserveTail: (v: boolean) => void;
  setCustomWordsRaw: (v: string) => void;
  setLocale: (l: Locale) => void;
  resetDefaults: () => void;
  loadSample: (sample: string) => void;
}

const ALL_ON = (): Record<Category, boolean> => {
  const e = {} as Record<Category, boolean>;
  for (const d of defaultDetectors()) e[d.id] = true;
  return e;
};

export const DEFAULT_PLACEHOLDER = "[REDACTED_{label}_{n}]";

export const useAppStore = create<AppState>((set) => ({
  input: "",
  enabled: ALL_ON(),
  placeholder: DEFAULT_PLACEHOLDER,
  preserveTail: false,
  customWordsRaw: "",
  locale: "en",
  setInput: (v) => set({ input: v }),
  toggleCategory: (c) =>
    set((s) => ({ enabled: { ...s.enabled, [c]: !s.enabled[c] } })),
  setPlaceholder: (v) => set({ placeholder: v }),
  setPreserveTail: (v) => set({ preserveTail: v }),
  setCustomWordsRaw: (v) => set({ customWordsRaw: v }),
  setLocale: (l) => set({ locale: l }),
  resetDefaults: () =>
    set({
      enabled: ALL_ON(),
      placeholder: DEFAULT_PLACEHOLDER,
      preserveTail: false,
      customWordsRaw: "",
    }),
  loadSample: (sample) => set({ input: sample }),
}));
