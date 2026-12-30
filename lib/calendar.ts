const DAY_MS = 24 * 60 * 60 * 1000;
const LINE_BREAK = "\r\n";

type CalendarEntry = {
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** HH:MM, or null for an all-day entry */
  time: string | null;
  description: string;
};

const compact = (value: string) => value.replace(/[-:]/g, "");

const escapeText = (value: string) =>
  value.replace(/[\\;,]/g, (char) => `\\${char}`).replace(/\r?\n/g, "\\n");

/** An iCalendar file. Times have no zone, so they mean the clock time printed in the letter. */
export function calendarFile({ title, date, time, description }: CalendarEntry): string {
  const nextDay = new Date(Date.parse(date) + DAY_MS).toISOString().slice(0, 10);
  const when = time
    ? [`DTSTART:${compact(date)}T${compact(time)}00`]
    : [`DTSTART;VALUE=DATE:${compact(date)}`, `DTEND;VALUE=DATE:${compact(nextDay)}`];
  const stamp = `${new Date().toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Letter Helper//EN",
    "BEGIN:VEVENT",
    `UID:${crypto.randomUUID()}`,
    `DTSTAMP:${stamp}`,
    ...when,
    `SUMMARY:${escapeText(title)}`,
    `DESCRIPTION:${escapeText(description)}`,
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join(LINE_BREAK);
}
