import React from "react";
import Link from "next/link";
import { COURSE_CONTENT } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function HeroCourse() {
  const { hero } = COURSE_CONTENT;

  return (
    <section className="relative bg-espresso text-branco pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7 md:pt-10 lg:pt-16">
            <RevealBlock immediate>
              <p className="editorial-label text-areia mb-6">{hero.label}</p>
            </RevealBlock>

            <RevealLines
              as="h1"
              immediate
              className="display-h1 text-branco"
              lines={[
                <React.Fragment key="hc1">{hero.titleBefore}</React.Fragment>,
                <em key="hc2" className="italic">
                  {hero.titleItalic}
                </em>,
              ]}
            />

            <RevealBlock immediate delay={0.14}>
              <p className="mt-8 max-w-md text-base md:text-lg leading-relaxed text-areia">
                {hero.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-7">
                <EditorialButton href="#investimento" variant="taupe">
                  {hero.cta}
                </EditorialButton>

                <Link
                  href="#modulos"
                  className="link-underline link-underline-resting py-2 editorial-label text-branco"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </RevealBlock>
          </div>

          <div className="md:col-span-5 md:-mr-16 lg:-mr-[max(4rem,calc((100vw-1440px)/2+4rem))]">
            <EditorialImage
              src={hero.image}
              alt={hero.imageAlt}
              aspect="3/4"
              priority
              cursorView
              sizes="(max-width: 767px) 100vw, 46vw"
              caption={hero.imageCaption}
              className="[&_figcaption]:text-areia/80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
