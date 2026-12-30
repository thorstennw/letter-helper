import type { Range } from "./sentences.ts";
import type { CheckedReading } from "./verify.ts";

export type Kind = "request" | "date" | "step";
export type Mark = Range & { kind: Kind };
export type Segment = { start: number; text: string; kinds: Kind[] };

export function marksOf(reading: CheckedReading): Mark[] {
  const marks = (kind: Kind, items: { evidence: Range[] | null }[]) =>
    items.flatMap(({ evidence }) => (evidence ?? []).map((range) => ({ ...range, kind })));
  return [
    ...marks("request", [reading.request]),
    ...marks("date", reading.dates),
    ...marks("step", reading.steps),
  ];
}

/** Cuts the text wherever a mark starts or ends, so that overlapping marks can share words. */
export function segmentsOf(text: string, marks: Mark[]): Segment[] {
  const cuts = new Set([0, text.length, ...marks.flatMap(({ start, end }) => [start, end])]);
  const sorted = [...cuts].sort((a, b) => a - b);
  return sorted.slice(0, -1).map((start, index) => {
    const end = sorted[index + 1];
    const covering = marks.filter((mark) => mark.start <= start && mark.end >= end);
    return { start, text: text.slice(start, end), kinds: [...new Set(covering.map(({ kind }) => kind))] };
  });
}
