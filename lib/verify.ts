import type { Reading } from "./letter.ts";
import { splitSentences, type Range } from "./sentences.ts";

const GERMAN_MONTHS = [
  "januar", "februar", "märz", "april", "mai", "juni",
  "juli", "august", "september", "oktober", "november", "dezember",
];
const ENGLISH_MONTHS = [
  "january", "february", "march", "april", "may", "june",
  "july", "august", "september", "october", "november", "december",
];
const NUMBER = String.raw`\d[\d.,]*\d|\d`;
const AMOUNT = new RegExp(`(?:€|EUR)\\s?(${NUMBER})|(${NUMBER})\\s?(?:€|EUR|Euro)`, "gi");

/** Where the letter says it, or null when the letter doesn't back the answer up. */
type Evidence = { evidence: Range[] | null };

type Checked<T> = Omit<T, "sentences"> & Evidence;
export type LetterDate = Checked<Reading["dates"][number]>;
export type Answer = Checked<Reading["request"]>;
export type CheckedReading = Pick<Reading, "transcript" | "sender"> & {
  request: Answer;
  dates: LetterDate[];
  steps: Answer[];
};

/** Whether the text prints this calendar date, in a German, English or ISO format. */
export function printsDate(isoDate: string, text: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return false;
  const [year, month, day] = match.slice(1).map(Number);
  const months = [GERMAN_MONTHS[month - 1], ENGLISH_MONTHS[month - 1]].join("|");
  const shortYear = `(?:${year}|${String(year).slice(2)})`;
  const formats = [
    `(?<!\\d)0?${day}\\.\\s?0?${month}\\.\\s?${shortYear}(?!\\d)`,
    `(?<!\\d)0?${day}(?:\\.|st|nd|rd|th)?\\s+(?:${months})\\s+${year}`,
    `(?:${months})\\s+0?${day}(?:st|nd|rd|th)?,?\\s+${year}`,
    isoDate,
  ];
  return new RegExp(formats.join("|"), "i").test(text);
}

/** Amounts of money in cents, whether written 1.234,50 or 1,234.50. */
export function amountsIn(text: string): number[] {
  return [...text.matchAll(AMOUNT)].map((match) => {
    const [, whole, cents = "0"] = /^(.*?)(?:[.,](\d{1,2}))?$/.exec(match[1] ?? match[2])!;
    return Number(whole.replace(/[.,]/g, "")) * 100 + Number(cents.padEnd(2, "0"));
  });
}

/** Looks up every answer in the letter and drops the evidence where the facts don't match. */
export function checkReading({ transcript, sender, request, dates, steps }: Reading): CheckedReading {
  const letterSentences = splitSentences(transcript);
  const letterAmounts = new Set(amountsIn(transcript));

  const cited = (numbers: number[]): Range[] | null => {
    const ranges = [...new Set(numbers)].sort((a, b) => a - b).map((n) => letterSentences[n - 1]);
    return ranges.length > 0 && ranges.every(Boolean) ? ranges : null;
  };
  const checkAnswer = ({ text, sentences }: Reading["request"]): Answer => ({
    text,
    evidence: amountsIn(text).every((amount) => letterAmounts.has(amount)) ? cited(sentences) : null,
  });

  return {
    transcript,
    sender,
    request: checkAnswer(request),
    steps: steps.map(checkAnswer),
    dates: dates.map(({ sentences, ...item }) => {
      const ranges = cited(sentences);
      const citedText = ranges?.map(({ start, end }) => transcript.slice(start, end)).join(" ") ?? "";
      const isPrinted = item.date === null || printsDate(item.date, citedText);
      return { ...item, evidence: isPrinted ? ranges : null };
    }),
  };
}
