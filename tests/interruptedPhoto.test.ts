import assert from "node:assert/strict";
import { test } from "node:test";
import { photoEnded, photoStarted, takeInterruptedPhoto } from "../lib/interruptedPhoto.ts";

const START = 1_000_000;
const MINUTE = 60_000;

function memoryStore() {
  const items = new Map<string, string>();
  return {
    getItem: (key: string) => items.get(key) ?? null,
    setItem: (key: string, value: string) => void items.set(key, value),
    removeItem: (key: string) => void items.delete(key),
  };
}

test("reports a photo that never arrived, but only once", () => {
  const store = memoryStore();
  photoStarted(store, START);
  assert.equal(takeInterruptedPhoto(store, START + MINUTE), true);
  assert.equal(takeInterruptedPhoto(store, START + MINUTE), false);
});

test("reports nothing when the photo arrived or was cancelled", () => {
  const store = memoryStore();
  photoStarted(store, START);
  photoEnded(store);
  assert.equal(takeInterruptedPhoto(store, START + MINUTE), false);
});

test("reports nothing on a later visit", () => {
  const store = memoryStore();
  photoStarted(store, START);
  assert.equal(takeInterruptedPhoto(store, START + 11 * MINUTE), false);
});
