import type {
  Category,
  Detector,
  RedactOptions,
  RedactResult,
  RedactionSpan,
  ReplaceCtx,
} from "./types";
import { buildCustomDetector, coreReplace, defaultDetectors } from "./detectors";

interface RawMatch {
  start: number;
  end: number;
  text: string;
  detector: Detector;
}

export function redact(input: string, opts: RedactOptions): RedactResult {
  const detectors = defaultDetectors().filter((d) => {
    if (d.id === "custom") return false;
    return opts.enabled[d.id] !== false;
  });
  const custom = buildCustomDetector(opts.customWords ?? []);
  if (custom && opts.enabled.custom !== false) detectors.push(custom);
  const labelFor = (cat: Category, fallback: string) =>
    opts.labelMap?.[cat] ?? fallback;

  const raws: RawMatch[] = [];
  for (const det of detectors) {
    const re = new RegExp(det.regex.source, det.regex.flags);
    let m: RegExpExecArray | null;
    while ((m = re.exec(input)) !== null) {
      if (m[0].length === 0) {
        re.lastIndex++;
        continue;
      }
      raws.push({
        start: m.index,
        end: m.index + m[0].length,
        text: m[0],
        detector: det,
      });
      if (!re.global) break;
    }
  }

  const merged = mergeMatches(raws);

  const counts = {} as Record<Category, number>;
  const counters: Partial<Record<Category, number>> = {};
  let globalIdx = 1;

  const spans: RedactionSpan[] = [];
  let cursor = 0;
  const out: string[] = [];

  for (const rm of merged) {
    const cat = rm.detector.id;
    const ctx: ReplaceCtx = {
      index: globalIdx,
      preserveTail: opts.preserveTail,
      placeholder: opts.placeholder,
      categoryLabel: labelFor(cat, rm.detector.label),
    };
    const replacement = rm.detector.replace
      ? rm.detector.replace(rm.text, ctx)
      : coreReplace(rm.text, ctx);

    if (replacement === rm.text) {
      if (cursor < rm.start) out.push(input.slice(cursor, rm.start));
      out.push(rm.text);
      cursor = rm.end;
      continue;
    }

    counters[cat] = (counters[cat] ?? 0) + 1;
    counts[cat] = counters[cat]!;
    globalIdx++;

    if (cursor < rm.start) out.push(input.slice(cursor, rm.start));
    out.push(replacement);
    spans.push({
      start: rm.start,
      end: rm.end,
      text: rm.text,
      replacement,
      category: cat,
      label: labelFor(cat, rm.detector.label),
    });
    cursor = rm.end;
  }
  if (cursor < input.length) out.push(input.slice(cursor));

  for (const d of defaultDetectors()) {
    if (!(d.id in counts)) counts[d.id] = 0;
  }

  return { output: out.join(""), spans, counts };
}

function mergeMatches(raws: RawMatch[]): RawMatch[] {
  if (raws.length === 0) return [];
  const sorted = [...raws].sort((a, b) => a.start - b.start || b.end - a.end);
  const result: RawMatch[] = [];
  for (const r of sorted) {
    const last = result[result.length - 1];
    if (!last || r.start >= last.end) {
      result.push(r);
      continue;
    }
    if (r.end > last.end) {
      const lastLen = last.end - last.start;
      const rLen = r.end - r.start;
      if (rLen > lastLen || (rLen === lastLen && r.start < last.start)) {
        result[result.length - 1] = r;
      }
    }
  }
  return result;
}
