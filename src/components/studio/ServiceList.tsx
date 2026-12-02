import React from "react";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { ServiceCategoryCard } from "./ServiceCategoryCard";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function ServiceList() {
  const { services } = STUDIO_CONTENT;

  return (
    <section
      id="servicos"
      className="bg-linho section-spacing scroll-mt-20"
    >
      <div className="site-container">
        <SectionHeader
          eyebrow={services.eyebrow}
          titlePrefix={services.titlePrefix}
          titleItalic={services.titleItalic}
          titleSuffix={services.titleSuffix}
          supporting={services.supporting}
          className="mb-14"
        />

        {/* Cards clicáveis 2x2 no desktop, 1 por linha no mobile */}
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8">
          {services.categories.map((category) => (
            <ServiceCategoryCard
              key={category.name}
              category={category}
              ctaLabel={services.ctaLabel}
            />
          ))}
        </div>

        <RevealBlock className="mt-12">
          <CTAButton href={buildWhatsAppUrl()} external variant="primary">
            AGENDAR HORÁRIO
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
