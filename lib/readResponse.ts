import type { CheckedReading } from "./verify.ts";

/** After resizing in the browser, photos are far smaller than this. */
export const MAX_IMAGE_BYTES = 4 * 1024 * 1024;
export const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export type ReadError = "bad_image" | "not_a_letter" | "visitor_limit" | "total_limit" | "failed";

export type ReadResponse = { reading: CheckedReading } | { error: ReadError };
