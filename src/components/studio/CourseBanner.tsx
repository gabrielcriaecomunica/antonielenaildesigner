import React from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function CourseBanner() {
  const { courseBanner } = STUDIO_CONTENT;

  return (
    <section className="bg-taupe py-20 md:py-28 text-branco">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <RevealBlock>
              <p className="editorial-label text-porcelana/85 mb-4">
                {courseBanner.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-branco"
              lines={[
                <React.Fragment key="cb1">
                  {courseBanner.titlePrefix}
                </React.Fragment>,
                <em key="cb2" className="italic">
                  {courseBanner.titleItalic}
                </em>,
              ]}
            />
            <RevealBlock delay={0.1}>
              <p className="mt-5 max-w-xl text-base md:text-lg text-porcelana/90 leading-relaxed">
                {courseBanner.description}
              </p>
            </RevealBlock>
          </div>

          <div className="md:col-span-4 md:flex md:justify-end">
            <RevealBlock delay={0.14}>
              <EditorialButton href="/curso" variant="light">
                {courseBanner.cta}
              </EditorialButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
