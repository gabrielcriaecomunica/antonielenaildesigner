import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function CourseFormat() {
  const { format, checkoutUrl } = COURSE_CONTENT;

  return (
    <section className="bg-porcelana section-spacing">
      <div className="site-container">
        <SectionHeader
          eyebrow={format.eyebrow}
          titlePrefix={format.titlePrefix}
          titleItalic={format.titleItalic}
          titleSuffix={format.titleSuffix}
          supporting={format.supporting}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {format.items.map((item, idx) => (
            <RevealBlock
              key={item.number}
              delay={idx * 0.05}
              className="border-t border-areia pt-6"
            >
              <span className="editorial-numeral text-3xl text-taupe block mb-4">
                {item.number}
              </span>
              <h3 className="display-h3 text-cacau mb-3">{item.title}</h3>
              <p className="text-[17px] leading-[1.65] text-taupe-escuro">
                {item.description}
              </p>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock className="mt-12">
          <CTAButton href={checkoutUrl} external variant="primary">
            {format.cta}
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
