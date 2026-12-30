import assert from "node:assert/strict";
import { test } from "node:test";
import { segmentsOf } from "../lib/highlight.ts";

test("overlapping marks share the words they have in common and lose no text", () => {
  const segments = segmentsOf("abcdefgh", [
    { start: 1, end: 5, kind: "request" },
    { start: 3, end: 7, kind: "date" },
  ]);

  assert.deepEqual(
    segments.map(({ text, kinds }) => [text, kinds]),
    [["a", []], ["bc", ["request"]], ["de", ["request", "date"]], ["fg", ["date"]], ["h", []]],
  );
});

test("text without marks stays in one piece", () => {
  assert.deepEqual(segmentsOf("abc", []), [{ start: 0, text: "abc", kinds: [] }]);
});
