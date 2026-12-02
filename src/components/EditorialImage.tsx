import React from "react";
import Image from "next/image";
import { RevealImage } from "./MotionPrimitives";

interface EditorialImageProps {
  src: string;
  alt: string;
  aspect?: "3/4" | "4/5";
  sizes: string;
  priority?: boolean;
  className?: string;
  caption?: string;
  cursorView?: boolean;
}

export function EditorialImage({
  src,
  alt,
  aspect = "4/5",
  sizes,
  priority = false,
  className = "",
  caption,
  cursorView = false,
}: EditorialImageProps) {
  const aspectClass = aspect === "3/4" ? "aspect-[3/4]" : "aspect-[4/5]";

  return (
    <figure className={`group ${className}`}>
      <RevealImage
        priority={priority}
        className={`relative w-full ${aspectClass} bg-linho border border-areia/60 rounded-[2px]`}
      >
        <div
          className="relative h-full w-full"
          {...(cursorView ? { "data-cursor": "view" } : {})}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            loading={priority ? "eager" : "lazy"}
            quality={85}
            className="object-cover saturate-[0.9] contrast-[0.98] transition-transform duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.02]"
          />
          {/* Leve grão fotográfico (noise SVG a 3% de opacidade) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 photo-grain"
          />
        </div>
      </RevealImage>
      {caption ? (
        <figcaption className="mt-3 text-xs tracking-[0.06em] text-taupe-escuro">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
