/**
 * Phones can reload the page while their camera is open, usually to free memory. The photo is
 * lost then, so the page has to remember that one was on its way.
 */
const STORAGE_KEY = "photo-started-at";
/** Later than this, the visit is a new one and the message would only confuse. */
const MAX_AGE_MS = 10 * 60 * 1000;

type Store = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export function photoStarted(store: Store, now = Date.now()) {
  store.setItem(STORAGE_KEY, String(now));
}

export function photoEnded(store: Store) {
  store.removeItem(STORAGE_KEY);
}

/** True once after a reload that lost a photo. */
export function takeInterruptedPhoto(store: Store, now = Date.now()): boolean {
  const startedAt = store.getItem(STORAGE_KEY);
  store.removeItem(STORAGE_KEY);
  return startedAt !== null && now - Number(startedAt) <= MAX_AGE_MS;
}

/** Browsers that block storage throw on access. Only the message is lost then. */
export function browserStore(): Store {
  try {
    return window.localStorage;
  } catch {
    return { getItem: () => null, setItem: () => {}, removeItem: () => {} };
  }
}
