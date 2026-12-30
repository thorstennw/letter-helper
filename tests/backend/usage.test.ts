// Runs against the local backend only: `npm run test:backend` while the app is running.
// It empties today's counters before and after.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { after, beforeEach, test } from "node:test";
import { createClient } from "@aws-amplifygen3/backend-client-js";
import { takeReading } from "../../lib/usage.ts";

const PER_VISITOR = 5;
const IN_TOTAL = 50;
const { local } = JSON.parse(readFileSync("amplify.local.json", "utf8"));
process.env.AMPLIFY_BACKEND_URL = local.endpoint;

const query = (sql: string) =>
  execFileSync("aws", ["amplifygen3", "local", "db", "query", sql], { encoding: "utf8" });
const reset = () => query("delete from public.usage_days");

beforeEach(reset);
after(reset);

test("a visitor gets five readings a day, and others still get theirs", async () => {
  const results = [];
  for (let i = 0; i <= PER_VISITOR; i++) results.push(await takeReading("203.0.113.1"));

  assert.deepEqual(results, [...Array(PER_VISITOR).fill("ok"), "visitor_limit"]);
  assert.equal(await takeReading("203.0.113.2"), "ok");
});

test("simultaneous requests can't exceed the total", async () => {
  const visitors = Array.from({ length: IN_TOTAL + 10 }, (_, i) => `198.51.100.${i}`);

  const results = await Promise.all(visitors.map(takeReading));

  assert.equal(results.filter((result) => result === "ok").length, IN_TOTAL);
  assert.equal(results.filter((result) => result === "total_limit").length, 10);
});

test("addresses aren't stored, and yesterday's counters disappear", async () => {
  query("insert into public.usage_days (day, readings) values (current_date - 3, 50)");

  await takeReading("203.0.113.9");

  assert.doesNotMatch(query("select * from public.usage_visitors"), /203\.0\.113\.9/);
  assert.match(query("select count(*) as days from public.usage_days"), /\b1\b/);
});

test("the public key can neither use the allowance nor read the counters", async () => {
  const guest = createClient(local.endpoint, "hpk_v1.local");

  const used = await guest.rpc("use_reading", { visitor_address: "x" });
  const read = await guest.from("usage_days").select("*");

  assert.ok(used.error);
  assert.equal(read.error?.code, "42501");
});
