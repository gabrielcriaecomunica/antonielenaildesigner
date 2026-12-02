import React from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { BeautyStudioScript } from "../BrandMark";
import { RevealBlock } from "../MotionPrimitives";

export function WhyAntoniele() {
  const { essence } = STUDIO_CONTENT;

  return (
    <section className="bg-porcelana py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* Manifesto + assinatura oficial */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 pb-16 border-b border-areia">
          <div className="lg:col-span-3">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro">
                {essence.label}
              </p>
              <div className="mt-6">
                <BeautyStudioScript className="h-8 w-auto" />
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-8 lg:col-start-5">
            <RevealBlock delay={0.08}>
              <blockquote className="font-serif text-[1.55rem] md:text-[2.25rem] leading-[1.3] tracking-[-0.01em] text-cacau">
                {essence.manifesto}
              </blockquote>
            </RevealBlock>
          </div>
        </div>

        {/* Três pilares em colunas equilibradas */}
        <div className="grid grid-cols-1 gap-10 pt-14 md:grid-cols-3 md:gap-12">
          {essence.pillars.map((item, idx) => (
            <RevealBlock key={item.number} delay={idx * 0.06}>
              <span className="editorial-numeral block text-3xl text-taupe mb-4">
                {item.number}
              </span>
              <h3 className="font-serif text-2xl leading-snug text-cacau mb-3">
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
