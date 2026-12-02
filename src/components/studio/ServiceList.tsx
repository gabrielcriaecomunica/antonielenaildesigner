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
      className="bg-porcelana section-spacing border-t border-areia scroll-mt-20"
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

        {/* Grid 2x2 no desktop com peso idêntico para todas as 4 categorias */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {services.categories.map((category) => (
            <ServiceCategoryCard
              key={category.number}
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
