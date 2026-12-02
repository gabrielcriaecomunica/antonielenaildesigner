import React from "react";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function ProcessSection() {
  const { process } = STUDIO_CONTENT;

  return (
    <section className="bg-linho section-spacing">
      <div className="site-container">
        <SectionHeader
          eyebrow={process.eyebrow}
          titlePrefix={process.titlePrefix}
          titleItalic={process.titleItalic}
          titleSuffix={process.titleSuffix}
          supporting={process.supporting}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {process.steps.map((step, idx) => (
            <RevealBlock
              key={step.number}
              delay={idx * 0.05}
              className="border-t border-areia pt-6"
            >
              <span className="editorial-numeral text-3xl text-taupe block mb-4">
                {step.number}
              </span>
              <h3 className="display-h3 text-cacau mb-3">{step.title}</h3>
              <p className="text-[17px] leading-[1.65] text-taupe-escuro">
                {step.description}
              </p>
            </RevealBlock>
          ))}
        </div>

        <RevealBlock className="mt-12">
          <CTAButton href={buildWhatsAppUrl()} external variant="primary">
            {process.cta}
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
