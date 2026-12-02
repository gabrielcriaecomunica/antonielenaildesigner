import React from "react";
import Image from "next/image";
import { COURSE_CONTENT } from "@/data/content";
import { BeautyStudioScript } from "../BrandMark";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { RevealBlock, RevealImage } from "../MotionPrimitives";

export function TeacherBio() {
  const { teacher, checkoutUrl } = COURSE_CONTENT;

  return (
    <section id="sobre" className="bg-linho section-spacing scroll-mt-20">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          <div className="lg:col-span-5">
            <RevealImage className="aspect-[3/4] w-full rounded-[4px] border border-areia bg-porcelana">
              <Image
                src={teacher.image}
                alt={teacher.imageAlt}
                fill
                sizes="(max-width: 1023px) 100vw, 40vw"
                className="object-cover saturate-[0.9]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 photo-grain"
              />
              <div className="absolute inset-x-0 bottom-0 bg-espresso/75 px-6 py-6 md:px-8 md:py-7">
                <p className="font-serif italic text-xl md:text-2xl leading-snug text-branco">
                  “{teacher.imageQuote}”
                </p>
              </div>
            </RevealImage>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeader
              eyebrow={teacher.eyebrow}
              titlePrefix={teacher.titlePrefix}
              titleItalic={teacher.titleItalic}
              titleSuffix={teacher.titleSuffix}
              supporting={teacher.supporting}
              className="mb-8"
            />

            <RevealBlock className="flex flex-col gap-5">
              {teacher.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[17px] leading-[1.65] text-taupe-escuro"
                >
                  {paragraph}
                </p>
              ))}
            </RevealBlock>

            <RevealBlock delay={0.1}>
              <div className="mt-8 border-t border-areia pt-6 flex flex-wrap items-center justify-between gap-6">
                <BeautyStudioScript className="h-8 w-auto" />

                <CTAButton href={checkoutUrl} external variant="primary">
                  {teacher.cta}
                </CTAButton>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
