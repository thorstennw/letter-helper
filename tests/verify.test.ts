import assert from "node:assert/strict";
import { test } from "node:test";
import { amountsIn, checkReading, printsDate } from "../lib/verify.ts";

const TRANSCRIPT = "Zahlen Sie 187,43 Euro bis zum 28. Januar 2027.\nLegen Sie innerhalb eines Monats Einspruch ein.";
const PAYMENT = 1;
const OBJECTION = 2;

const reading = (changes: { date?: string | null; sentences?: number[]; request?: string }) => ({
  isLetter: true,
  transcript: TRANSCRIPT,
  sender: "Stadtwerke",
  request: { text: changes.request ?? "Pay €187.43", sentences: [PAYMENT] },
  dates: [
    { label: "Payment", date: changes.date ?? null, time: null, note: null, sentences: changes.sentences ?? [PAYMENT] },
  ],
  steps: [],
});

test("recognises the date formats letters use", () => {
  for (const text of ["am 28. Januar 2027", "bis 28.01.2027", "bis 28.1.27", "by 28 January 2027", "by January 28, 2027"]) {
    assert.ok(printsDate("2027-01-28", text), text);
  }
});

test("doesn't accept another date", () => {
  for (const text of ["am 8. Januar 2027", "bis 28.02.2027", "bis 28.01.2028", "bis 128.01.2027", "innerhalb eines Monats"]) {
    assert.ok(!printsDate("2027-01-28", text), text);
  }
  assert.ok(!printsDate("soon", "soon"));
});

test("a date needs a cited sentence that prints it", () => {
  const evidence = (date: string | null, sentence: number) =>
    checkReading(reading({ date, sentences: [sentence] })).dates[0].evidence;

  assert.deepEqual(evidence("2027-01-28", PAYMENT), [{ start: 0, end: 47 }]);
  assert.equal(evidence("2027-02-28", OBJECTION), null);
  assert.equal(evidence("2027-01-28", OBJECTION), null);
  assert.ok(evidence(null, OBJECTION));
});

test("an answer without a real sentence has no evidence", () => {
  assert.equal(checkReading(reading({ sentences: [] })).dates[0].evidence, null);
  assert.equal(checkReading(reading({ sentences: [99] })).dates[0].evidence, null);
});

test("reads amounts in German and English notation", () => {
  assert.deepEqual(amountsIn("1.234,50 Euro, €1,234.50, 93 €, EUR 12.5 und 1.200 Euro"), [123450, 123450, 9300, 1250, 120000]);
});

test("an amount that isn't in the letter costs the answer its evidence", () => {
  assert.ok(checkReading(reading({ request: "Pay €187.43" })).request.evidence);
  assert.equal(checkReading(reading({ request: "Pay €178.43" })).request.evidence, null);
});
