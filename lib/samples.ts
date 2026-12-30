import appointmentDe from "../data/samples/appointment.de.json";
import appointmentEn from "../data/samples/appointment.en.json";
import billDe from "../data/samples/bill.de.json";
import billEn from "../data/samples/bill.en.json";
import decisionDe from "../data/samples/decision.de.json";
import decisionEn from "../data/samples/decision.en.json";
import type { Language } from "./letter.ts";
import type { CheckedReading } from "./verify.ts";

export const SAMPLE_IDS = ["appointment", "bill", "decision"] as const;
export type SampleId = (typeof SAMPLE_IDS)[number];

export const SAMPLES: Record<SampleId, Record<Language, CheckedReading>> = {
  appointment: { en: appointmentEn, de: appointmentDe },
  bill: { en: billEn, de: billDe },
  decision: { en: decisionEn, de: decisionDe },
};

export const sampleImage = (id: SampleId) => `/samples/${id}.png`;
