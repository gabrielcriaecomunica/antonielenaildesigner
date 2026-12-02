import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function ForWhom() {
  const { audience, checkoutUrl } = COURSE_CONTENT;

  return (
    <section className="bg-porcelana section-spacing">
      <div className="site-container">
        <SectionHeader
          eyebrow={audience.eyebrow}
          titlePrefix={audience.titlePrefix}
          titleItalic={audience.titleItalic}
          titleSuffix={audience.titleSuffix}
          supporting={audience.supporting}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {audience.columns.map((col, idx) => (
            <RevealBlock key={col.title} delay={idx * 0.06}>
              <article className="editorial-card h-full border border-areia bg-linho">
                <span className="editorial-numeral text-2xl text-taupe block mb-4">
                  0{idx + 1}
                </span>
                <h3 className="display-h3 text-cacau mb-6">{col.title}</h3>

                <ul className="border-t border-areia divide-y divide-areia">
                  {col.points.map((point, pIdx) => (
                    <li
                      key={pIdx}
                      className="py-4 text-[17px] leading-[1.65] text-taupe-escuro"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock className="mt-12">
          <CTAButton href={checkoutUrl} external variant="primary">
            {audience.cta}
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
