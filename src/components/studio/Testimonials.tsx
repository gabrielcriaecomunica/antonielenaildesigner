import React from "react";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { Testimonial } from "./Testimonial";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function Testimonials() {
  const { testimonials } = STUDIO_CONTENT;

  return (
    <section className="bg-porcelana section-spacing">
      <div className="site-container">
        <SectionHeader
          eyebrow={testimonials.eyebrow}
          titlePrefix={testimonials.titlePrefix}
          titleItalic={testimonials.titleItalic}
          titleSuffix={testimonials.titleSuffix}
          supporting={testimonials.supporting}
          className="mb-14"
        />

        {/* Scroll-snap carrossel no mobile, 3 cards iguais no desktop */}
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
          {testimonials.items.map((item) => (
            <Testimonial
              key={item.id}
              item={item}
              className="w-[82vw] shrink-0 snap-center md:w-auto"
            />
          ))}
        </div>

        <RevealBlock className="mt-12">
          <CTAButton href={buildWhatsAppUrl()} external variant="primary">
            {testimonials.cta}
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
