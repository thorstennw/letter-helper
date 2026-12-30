import assert from "node:assert/strict";
import { test } from "node:test";
import { joinWrappedLines } from "../lib/transcript.ts";

test("joins the lines of a paragraph", () => {
  const wrapped = "Hierzu bitten wir Sie, am Dienstag, den 26. Januar 2027, um 10:30 Uhr in\nZimmer 214 zu\nerscheinen.";

  assert.equal(joinWrappedLines(wrapped), wrapped.replaceAll("\n", " "));
});

test("keeps addresses, paragraphs and lists as they are", () => {
  const text = "Frau\nAmira Beispiel\nMusterweg 12\n\nFolgende Unterlagen sind am Tag des Termins im Original vorzulegen:\n• gültiger Reisepass\n• Lichtbild";

  assert.equal(joinWrappedLines(text), text);
});
