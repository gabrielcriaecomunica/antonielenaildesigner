import React from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function WhyAntoniele() {
  const { pillars } = STUDIO_CONTENT;

  return (
    <section className="bg-porcelana py-24 md:py-44">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="mb-16 md:mb-24">
          <RevealBlock>
            <p className="editorial-label text-taupe-escuro mb-4">
              {pillars.label}
            </p>
          </RevealBlock>
          <RevealLines
            as="h2"
            className="display-h2 text-cacau max-w-xl"
            lines={[
              <React.Fragment key="p1">
                {pillars.titlePrefix}
                <em className="italic">{pillars.titleItalic}</em>
              </React.Fragment>,
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-12">
          {pillars.items.map((item, idx) => (
            <RevealBlock
              key={item.number}
              delay={idx * 0.06}
              className="border-t border-areia pt-8"
            >
              <span className="editorial-numeral block text-3xl text-taupe mb-6">
                {item.number}
              </span>
              <h3 className="font-serif text-2xl leading-snug text-cacau mb-4">
                {item.title}
              </h3>
              <p className="text-base leading-relaxed text-taupe-escuro">
                {item.description}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
