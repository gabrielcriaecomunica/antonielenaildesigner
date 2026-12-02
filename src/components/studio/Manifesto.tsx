import React from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { BeautyStudioScript } from "../BrandMark";
import { RevealBlock } from "../MotionPrimitives";

export function Manifesto() {
  const { manifesto } = STUDIO_CONTENT;

  return (
    <section className="bg-linho py-24 md:pt-44 md:pb-36">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-8">
                {manifesto.label}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.08}>
              <blockquote className="display-quote text-cacau">
                {manifesto.text}
              </blockquote>
            </RevealBlock>

            <RevealBlock delay={0.14}>
              <div className="mt-10 pt-8 border-t border-areia inline-flex items-center gap-4">
                <BeautyStudioScript className="h-8 w-auto text-taupe" />
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
