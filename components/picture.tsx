import Image from "next/image";
import { photos, type PhotoKey } from "@/lib/photos";

type Props = {
  photo: PhotoKey;
  /** Sizing and aspect ratio of the frame. */
  className?: string;
  sizes: string;
  priority?: boolean;
  still?: boolean;
  alt?: string;
};

/** Framed photograph with a wipe reveal and a slow drift. */
export function Picture({ photo, className = "", sizes, priority, still, alt }: Props) {
  const p = photos[photo];
  const img = (
    <Image src={p.src} alt={alt ?? p.alt} fill sizes={sizes} quality={82} preload={priority} placeholder="blur" className="object-cover" style={{ objectPosition: p.position }} />
  );
  return (
    <div className={`relative ${className}`}>
      <div data-clip={priority ? undefined : ""} className="absolute inset-0 overflow-hidden rounded-[var(--r,1.5rem)] bg-mist/30">
        {still ? <div className="absolute inset-0">{img}</div> : <div data-parallax className="absolute inset-x-0 -inset-y-[8%]">{img}</div>}
      </div>
    </div>
  );
}
