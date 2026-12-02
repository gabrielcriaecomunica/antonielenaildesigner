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
}

export function EditorialImage({
  src,
  alt,
  aspect = "4/5",
  sizes,
  priority = false,
  className = "",
}: EditorialImageProps) {
  const aspectClass = aspect === "3/4" ? "aspect-[3/4]" : "aspect-[4/5]";

  return (
    <RevealImage
      priority={priority}
      className={`w-full ${aspectClass} bg-linho border border-areia rounded-[4px] ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        loading={priority ? "eager" : "lazy"}
        quality={85}
        className="object-cover saturate-[0.9] contrast-[0.98]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 photo-grain"
      />
    </RevealImage>
  );
}
