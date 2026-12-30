"use client";

import { useRef } from "react";
import type { Kind } from "@/lib/highlight";
import type { Language } from "@/lib/letter";
import type { Range } from "@/lib/sentences";
import type { STRINGS } from "@/lib/strings";
import type { CheckedReading, LetterDate } from "@/lib/verify";
import { CalendarLink } from "./CalendarLink";
import { LetterText } from "./LetterText";

type Strings = (typeof STRINGS)["en"];

type Props = {
  strings: Strings;
  language: Language;
  reading: CheckedReading;
  image: string;
  note?: string;
  onStartOver: () => void;
};

function formatDate({ date, time }: LetterDate, language: Language): string {
  const day = new Intl.DateTimeFormat(language === "de" ? "de-DE" : "en-GB", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date!));
  if (!time) return day;
  return language === "de" ? `${day}, ${time} Uhr` : `${day}, ${time}`;
}

export function Result({ strings, language, reading, image, note, onStartOver }: Props) {
  const letter = useRef<HTMLDivElement>(null);

  function show([first]: Range[]) {
    const segment = letter.current?.querySelector<HTMLElement>(`[data-start="${first.start}"]`);
    segment?.scrollIntoView({ block: "center" });
    segment?.focus({ preventScroll: true });
  }

  const quoted = (ranges: Range[]) =>
    ranges.map(({ start, end }) => reading.transcript.slice(start, end)).join("\n");

  const evidence = (ranges: Range[] | null) =>
    ranges ? (
      <button type="button" className="text-button" onClick={() => show(ranges)}>
        {strings.show}
      </button>
    ) : (
      <p className="alert">{strings.notFound}</p>
    );

  const heading = (kind: Kind, text: string) => (
    <h2>
      <span className={`marker marker-${kind}`}>{text}</span>
    </h2>
  );

  return (
    <div className="result">
      <div className="answers">
        <h1>
          {strings.from} {reading.sender}
        </h1>
        {note && <p>{note}</p>}

        <section>
          {heading("request", strings.request)}
          <p>{reading.request.text}</p>
          {evidence(reading.request.evidence)}
        </section>

        <section>
          {heading("date", strings.dates)}
          {reading.dates.length === 0 && <p>{strings.noDates}</p>}
          <ul>
            {reading.dates.map((item, index) => (
              <li key={index}>
                <p>{item.label}</p>
                {/* A date the letter doesn't back up isn't shown, because people would act on it. */}
                {item.date && item.evidence && <p className="date">{formatDate(item, language)}</p>}
                {!item.date && (
                  <>
                    <p className="date">{item.note}</p>
                    <p>{strings.notCalculated}</p>
                  </>
                )}
                <div className="actions">
                  {evidence(item.evidence)}
                  {item.date && item.evidence && (
                    <CalendarLink
                      label={strings.addToCalendar}
                      title={`${item.label} (${reading.sender})`}
                      date={item.date}
                      time={item.time}
                      description={quoted(item.evidence)}
                    />
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section>
          {heading("step", strings.steps)}
          {reading.steps.length === 0 && <p>{strings.noSteps}</p>}
          <ol>
            {reading.steps.map((item, index) => (
              <li key={index}>
                <p>{item.text}</p>
                {evidence(item.evidence)}
              </li>
            ))}
          </ol>
        </section>

        <p className="disclaimer">{strings.disclaimer}</p>
        <button type="button" className="primary" onClick={onStartOver}>
          {strings.startOver}
        </button>
      </div>

      <div className="letter" ref={letter}>
        <h2>{strings.letterText}</h2>
        <LetterText reading={reading} />
        <details open>
          <summary>{strings.yourPhoto}</summary>
          {/* eslint-disable-next-line @next/next/no-img-element -- a local photo, nothing to optimise */}
          <img src={image} alt={strings.yourPhoto} />
        </details>
      </div>
    </div>
  );
}
