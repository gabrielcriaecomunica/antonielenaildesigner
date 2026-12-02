import React from "react";
import Link from "next/link";
import { COURSE_CONTENT } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function HeroCourse() {
  const { hero } = COURSE_CONTENT;

  return (
    <section className="relative bg-espresso text-branco pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <RevealBlock immediate>
              <p className="editorial-label text-areia mb-5">{hero.label}</p>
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

            <RevealBlock immediate delay={0.12}>
              <p className="mt-7 max-w-lg text-base md:text-lg leading-relaxed text-areia">
                {hero.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-7">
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

            <RevealBlock immediate delay={0.24}>
              <dl className="mt-12 grid grid-cols-2 gap-6 border-t border-branco/15 pt-7 sm:grid-cols-4">
                {hero.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="editorial-label text-[10px] text-areia/75">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 text-sm text-branco leading-snug">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealBlock>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <EditorialImage
              src={hero.image}
              alt={hero.imageAlt}
              aspect="3/4"
              priority
              cursorView
              sizes="(max-width: 1023px) 100vw, 42vw"
              caption={hero.imageCaption}
              className="[&_figcaption]:text-areia/80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
