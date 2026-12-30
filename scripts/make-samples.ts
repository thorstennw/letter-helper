// Saves the answers for the made-up letters: `npm run samples`. Calls the AI models, which costs a few cents.
import { readFileSync, writeFileSync } from "node:fs";
import { LANGUAGES } from "../lib/letter.ts";
import { readLetter } from "../lib/readLetter.ts";
import { checkReading } from "../lib/verify.ts";

const SAMPLE_IDS = ["appointment", "bill", "decision"];

await Promise.all(
  SAMPLE_IDS.flatMap((id) =>
    LANGUAGES.map(async (language) => {
      const image = readFileSync(`public/samples/${id}.png`);
      const reading = checkReading(await readLetter(image, "image/png", language));
      const answers = [reading.request, ...reading.dates, ...reading.steps];
      const unbacked = answers.filter(({ evidence }) => evidence === null);
      if (unbacked.length > 0) {
        throw new Error(`${id}.${language}: not backed up by the letter: ${JSON.stringify(unbacked)}`);
      }
      writeFileSync(`data/samples/${id}.${language}.json`, `${JSON.stringify(reading, null, 2)}\n`);
    }),
  ),
);
