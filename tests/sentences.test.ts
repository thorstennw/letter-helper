import assert from "node:assert/strict";
import { test } from "node:test";
import { splitSentences } from "../lib/sentences.ts";

const split = (text: string) => splitSentences(text).map(({ start, end }) => text.slice(start, end));

test("splits sentences and lines", () => {
  assert.deepEqual(split("Guten Tag!\n\nBitte zahlen Sie. Danke.\n• Reisepass\n• Lichtbild\n"), [
    "Guten Tag!", "Bitte zahlen Sie.", "Danke.", "• Reisepass", "• Lichtbild",
  ]);
});

test("keeps dates and abbreviations together", () => {
  assert.deepEqual(split("Kommen Sie am 26. Januar 2027 in Zimmer Nr. 214. Bis dann."), [
    "Kommen Sie am 26. Januar 2027 in Zimmer Nr. 214.", "Bis dann.",
  ]);
});
