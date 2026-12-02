import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function CourseFinalCta() {
  const { finalCta, checkoutUrl } = COURSE_CONTENT;

  return (
    <section className="bg-taupe py-20 md:py-28 text-branco">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <RevealBlock>
              <p className="editorial-label text-porcelana/85 mb-4">
                {finalCta.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-branco"
              lines={[
                <React.Fragment key="cf1">
                  {finalCta.titlePrefix}
                </React.Fragment>,
                <em key="cf2" className="italic">
                  {finalCta.titleItalic}
                </em>,
              ]}
            />
            <RevealBlock delay={0.1}>
              <p className="mt-5 max-w-xl text-base md:text-lg text-porcelana/90 leading-relaxed">
                {finalCta.description}
              </p>
            </RevealBlock>
          </div>

          <div className="md:col-span-4 md:flex md:justify-end">
            <RevealBlock delay={0.14}>
              <EditorialButton href={checkoutUrl} external variant="light">
                {finalCta.cta}
              </EditorialButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
