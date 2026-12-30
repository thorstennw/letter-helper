import assert from "node:assert/strict";
import { test } from "node:test";
import { visitorAddress } from "../lib/usage.ts";

const addressFrom = (headers: Record<string, string>) => visitorAddress(new Headers(headers));

test("recognises a visitor on every connection, whatever the port", () => {
  assert.equal(addressFrom({ "cloudfront-viewer-address": "203.0.113.7:46532" }), "203.0.113.7");
  assert.equal(addressFrom({ "cloudfront-viewer-address": "2001:db8::7:46532" }), "2001:db8::7");
});

test("ignores addresses the visitor can invent", () => {
  assert.equal(addressFrom({ "x-forwarded-for": "1.1.1.1" }), "unknown");
});
