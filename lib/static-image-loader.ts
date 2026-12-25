/** Points next/image at the sizes scripts/static-images.mjs writes after a static export. */
export default function staticImageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  return src.replace(/\.jpg$/, `-${width}.webp`);
}
