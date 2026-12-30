import assert from "node:assert/strict";
import { test } from "node:test";
import { calendarFile } from "../lib/calendar.ts";

const entry = { title: "Termin; Amt, Zimmer 2", date: "2027-01-31", time: null, description: "Zeile 1\nZeile 2" };

test("an entry without a time lasts all day, across the end of a month", () => {
  const file = calendarFile(entry);

  assert.match(file, /DTSTART;VALUE=DATE:20270131\r\nDTEND;VALUE=DATE:20270201\r\n/);
});

test("an entry with a time keeps the time printed in the letter", () => {
  assert.match(calendarFile({ ...entry, time: "10:30" }), /DTSTART:20270131T103000\r\n/);
});

test("special characters are escaped", () => {
  const file = calendarFile(entry);

  assert.match(file, /SUMMARY:Termin\\; Amt\\, Zimmer 2\r\n/);
  assert.match(file, /DESCRIPTION:Zeile 1\\nZeile 2\r\n/);
});
