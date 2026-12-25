// Writes every size lib/static-image-loader.ts can ask for, next to the exported originals.
import { readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve("out/_next/static/media");
const widths = [256, 420, 640, 828, 1080, 1280, 1600, 1920, 2560];
const files = (await readdir(dir)).filter((f) => f.endsWith(".jpg"));
for (const f of files) {
  const source = path.join(dir, f);
  await Promise.all(widths.map((width) => sharp(source).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toFile(source.replace(/\.jpg$/, `-${width}.webp`))));
}
console.log(`${files.length} photos, ${widths.length} sizes each`);
