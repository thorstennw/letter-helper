import { LANGUAGES, type Language } from "@/lib/letter";
import { readLetter } from "@/lib/readLetter";
import { IMAGE_TYPES, MAX_IMAGE_BYTES, type ReadError, type ReadResponse } from "@/lib/readResponse";
import { takeReading, visitorAddress } from "@/lib/usage";
import { checkReading } from "@/lib/verify";

const STATUS: Record<ReadError, number> = {
  bad_image: 400,
  not_a_letter: 422,
  visitor_limit: 429,
  total_limit: 429,
  failed: 502,
};

const respond = (body: ReadResponse) =>
  Response.json(body, {
    status: "error" in body ? STATUS[body.error] : 200,
    headers: { "Cache-Control": "no-store" },
  });

export async function POST(request: Request) {
  const language = new URL(request.url).searchParams.get("language") as Language;
  const mediaType = request.headers.get("content-type") ?? "";
  const size = Number(request.headers.get("content-length"));
  if (!LANGUAGES.includes(language) || !IMAGE_TYPES.includes(mediaType) || size > MAX_IMAGE_BYTES) {
    return respond({ error: "bad_image" });
  }
  const image = new Uint8Array(await request.arrayBuffer());
  if (image.length === 0 || image.length > MAX_IMAGE_BYTES) return respond({ error: "bad_image" });

  try {
    const allowance = await takeReading(visitorAddress(request.headers));
    if (allowance !== "ok") return respond({ error: allowance });

    const reading = await readLetter(image, mediaType, language);
    if (!reading.isLetter) return respond({ error: "not_a_letter" });
    return respond({ reading: checkReading(reading) });
  } catch (error) {
    // The name only: the message can contain the letter's text.
    console.error("Reading failed:", error instanceof Error ? error.name : "unknown error");
    return respond({ error: "failed" });
  }
}
