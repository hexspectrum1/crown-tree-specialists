"use client";
/** Resizes a photo in the browser so it fits in demo storage. Returns undefined if the browser cannot open the format (HEIC, usually). */
export async function shrink(file: File, max = 1000, quality = 0.72): Promise<string | undefined> {
  try {
    const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
    const k = Math.min(1, max / Math.max(bmp.width, bmp.height));
    const c = document.createElement("canvas");
    c.width = Math.round(bmp.width * k);
    c.height = Math.round(bmp.height * k);
    const ctx = c.getContext("2d")!;
    ctx.fillStyle = "#fff";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    bmp.close();
    return c.toDataURL("image/jpeg", quality);
  } catch {
    return undefined;
  }
}
