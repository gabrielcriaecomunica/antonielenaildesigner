import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { ModuleCard } from "./ModuleCard";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function CourseModules() {
  const { modules, checkoutUrl } = COURSE_CONTENT;

  return (
    <section id="conteudo" className="bg-linho section-spacing scroll-mt-20">
      <div className="site-container">
        <SectionHeader
          eyebrow={modules.eyebrow}
          titlePrefix={modules.titlePrefix}
          titleItalic={modules.titleItalic}
          titleSuffix={modules.titleSuffix}
          supporting={modules.supporting}
          className="mb-14"
        />

        {/* Grid 3 colunas no desktop, carrossel horizontal scroll-snap no mobile */}
        <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:px-0">
          {modules.items.map((mod) => (
            <ModuleCard
              key={mod.number}
              item={mod}
              className="w-[78vw] shrink-0 snap-center md:w-auto"
            />
          ))}
        </div>

        {/* Card Bônus em destaque taupe */}
        <RevealBlock className="mt-8">
          <article className="editorial-card bg-taupe text-branco flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <p className="editorial-label text-porcelana/90 mb-3">
                {modules.bonus.label}
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-branco mb-2">
                {modules.bonus.number} · {modules.bonus.title}
              </h3>
              <p className="text-[17px] leading-[1.65] text-porcelana">
                {modules.bonus.description}
              </p>
            </div>

            <span className="editorial-numeral text-5xl text-porcelana/80 shrink-0">
              +
            </span>
          </article>
        </RevealBlock>

        <RevealBlock className="mt-12">
          <CTAButton href={checkoutUrl} external variant="primary">
            {modules.cta}
          </CTAButton>
        </RevealBlock>
      </div>
    </section>
  );
}
