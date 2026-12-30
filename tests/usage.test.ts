import assert from "node:assert/strict";
import { test } from "node:test";
import { visitorAddress } from "../lib/usage.ts";

test("uses the address our proxy added, not one the visitor sent", () => {
  assert.equal(visitorAddress(new Headers({ "x-forwarded-for": "1.1.1.1, 203.0.113.7" })), "203.0.113.7");
});

test("visitors without an address share one allowance", () => {
  assert.equal(visitorAddress(new Headers()), "unknown");
});
