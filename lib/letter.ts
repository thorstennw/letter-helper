import { z } from "zod";

export const LANGUAGES = ["en", "de"] as const;
export type Language = (typeof LANGUAGES)[number];

const sentences = z
  .array(z.number().int())
  .describe("The numbers of the sentences in the letter that say this");

const answer = z.object({ text: z.string(), sentences });

export const explanationSchema = z.object({
  isLetter: z.boolean().describe("False when the text isn't a letter or can't be understood"),
  sender: z.string().describe("The organisation that sent the letter, or the person if there is none, as printed and not translated"),
  request: answer.describe("What the sender wants from the reader or has decided, with any amount of money"),
  dates: z.array(
    z.object({
      label: z.string().describe("What happens or is due then, in a few words"),
      date: z
        .string()
        .nullable()
        .describe("YYYY-MM-DD if the letter prints this calendar date, otherwise null"),
      time: z.string().nullable().describe("HH:MM if the letter gives a time, otherwise null"),
      note: z
        .string()
        .nullable()
        .describe("If date is null: how the letter says to work out the deadline"),
      sentences,
    }),
  ),
  steps: z.array(answer).describe("What the reader should do next, in order"),
});

export type Explanation = z.infer<typeof explanationSchema>;

export type Reading = Explanation & { transcript: string };
