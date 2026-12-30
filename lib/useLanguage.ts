"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { Language } from "./letter.ts";

const DEFAULT_LANGUAGE: Language = "en";

const neverChanges = () => () => {};
const browserLanguage = (): Language => (navigator.language.startsWith("de") ? "de" : "en");

/** Starts with the browser's language until the person picks one. */
export function useLanguage(): [Language, (language: Language) => void] {
  const detected = useSyncExternalStore(neverChanges, browserLanguage, () => DEFAULT_LANGUAGE);
  const [chosen, setChosen] = useState<Language | null>(null);
  const language = chosen ?? detected;

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return [language, setChosen];
}
