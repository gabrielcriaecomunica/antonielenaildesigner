import React from "react";
import { TestimonialItem } from "@/data/content";
import { StarIcon } from "../Icons";

interface TestimonialProps {
  item: TestimonialItem;
  className?: string;
}

export function Testimonial({ item, className = "" }: TestimonialProps) {
  return (
    <article
      className={`editorial-card flex flex-col justify-between border border-areia bg-linho ${className}`}
    >
      <div>
        <div
          className="flex items-center gap-1.5 text-taupe mb-6"
          aria-label={`${item.rating} de 5 estrelas`}
        >
          {Array.from({ length: item.rating }).map((_, idx) => (
            <StarIcon key={idx} className="h-4 w-4" />
          ))}
        </div>

        <blockquote className="text-[17px] leading-[1.65] text-cacau">
          “{item.quote}”
        </blockquote>
      </div>

      <div className="mt-8 border-t border-areia pt-5">
        <p className="font-serif text-xl text-cacau">{item.client}</p>
        <p className="editorial-label text-[11px] text-taupe-escuro mt-1">
          {item.service}
        </p>
      </div>
    </article>
  );
}
