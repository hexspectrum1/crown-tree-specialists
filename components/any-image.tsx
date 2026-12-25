import Image from "next/image";
import { isPhoto, photos } from "@/lib/photos";

/** A library photograph by key, or a picture uploaded in the demo dashboard (a data URL). Fills its frame. */
export function AnyImage({ src, alt, sizes, className = "" }: { src: string; alt?: string; sizes: string; className?: string }) {
  if (isPhoto(src)) return <Image src={photos[src].src} alt={alt ?? photos[src].alt} fill quality={82} placeholder="blur" sizes={sizes} className={`object-cover ${className}`} style={{ objectPosition: photos[src].position }} />;
  // eslint-disable-next-line @next/next/no-img-element
  return src.startsWith("data:image/") ? <img src={src} alt={alt ?? ""} className={`absolute inset-0 size-full object-cover ${className}`} /> : null;
}
