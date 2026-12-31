// Browser only.
const MAX_EDGE_PX = 2000;
const JPEG_QUALITY = 0.85;

/** Shrinks the photo for upload. Redrawing it also drops hidden data such as the location. */
export async function preparePhoto(source: File | HTMLVideoElement): Promise<Blob> {
  const bitmap = await createImageBitmap(source);
  const scale = Math.min(1, MAX_EDGE_PX / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("The photo could not be converted."))),
      "image/jpeg",
      JPEG_QUALITY,
    ),
  );
}
