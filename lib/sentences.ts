export type Range = { start: number; end: number };

// "28. Januar" and "Nr. 5" aren't the end of a sentence.
const UNFINISHED = /(?:\b\d{1,2}|\b(?:Nr|Abs|Art|Str|Tel|Dr|Hr|Fr|bzw|ggf|ca|z\.\s?B|d\.\s?h|i\.\s?V|i\.\s?A))\.\s*$/;

/** Where each sentence or line of the letter starts and ends, without surrounding spaces. */
export function splitSentences(text: string): Range[] {
  const pieces: string[] = [];
  for (const { segment } of new Intl.Segmenter("de", { granularity: "sentence" }).segment(text)) {
    const previous = pieces.at(-1);
    if (previous && UNFINISHED.test(previous) && !previous.includes("\n", previous.trimEnd().length)) {
      pieces[pieces.length - 1] += segment;
    } else {
      pieces.push(segment);
    }
  }

  let offset = 0;
  const ranges = pieces.map((piece) => {
    const start = offset + (piece.length - piece.trimStart().length);
    const end = offset + piece.trimEnd().length;
    offset += piece.length;
    return { start, end };
  });
  return ranges.filter(({ start, end }) => end > start);
}
