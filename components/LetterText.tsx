import { marksOf, segmentsOf } from "@/lib/highlight";
import type { CheckedReading } from "@/lib/verify";

/** The letter's own words, marked in the colors of the answers they back up. */
export function LetterText({ reading }: { reading: CheckedReading }) {
  return (
    <div className="letter-text" translate="no">
      {segmentsOf(reading.transcript, marksOf(reading)).map(({ start, text, kinds }) =>
        kinds.length > 0 ? (
          <mark
            key={start}
            data-start={start}
            tabIndex={-1}
            className={kinds.map((kind) => `mark-${kind}`).join(" ")}
          >
            {text}
          </mark>
        ) : (
          <span key={start}>{text}</span>
        ),
      )}
    </div>
  );
}
