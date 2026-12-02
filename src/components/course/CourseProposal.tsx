import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { PillarCard } from "./PillarCard";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function CourseProposal() {
  const { proposal, checkoutUrl } = COURSE_CONTENT;

  return (
    <section id="proposta" className="bg-porcelana section-spacing scroll-mt-20">
      <div className="site-container">
        <SectionHeader
          eyebrow={proposal.eyebrow}
          titlePrefix={proposal.titlePrefix}
          titleItalic={proposal.titleItalic}
          titleSuffix={proposal.titleSuffix}
          supporting={proposal.supporting}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {proposal.pillars.map((pillar, idx) => (
            <PillarCard
              key={pillar.number}
              pillar={pillar}
              delay={idx * 0.05}
            />
          ))}
        </div>

        <RevealBlock className="mt-12">
          <CTAButton href={checkoutUrl} external variant="primary">
            {proposal.cta}
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
