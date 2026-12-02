import React from "react";
import Image from "next/image";
import { COURSE_CONTENT } from "@/data/content";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function HeroCourse() {
  const { hero, checkoutUrl } = COURSE_CONTENT;

  return (
    <section className="bg-espresso text-branco pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <RevealBlock immediate>
              <p className="editorial-label text-areia mb-5">{hero.eyebrow}</p>

              <h1 className="display-h1 text-branco">
                {hero.titlePrefix}
                <em className="italic">{hero.titleItalic}</em>
              </h1>

              <p className="mt-6 max-w-xl text-[17px] leading-[1.65] text-areia">
                {hero.supporting}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <CTAButton href={checkoutUrl} external variant="primary">
                  {hero.primaryCta}
                </CTAButton>

                <CTAButton href="#conteudo" variant="secondary-light">
                  {hero.secondaryCta}
                </CTAButton>
              </div>
            </RevealBlock>
          </div>

          {/* Foto da Antoniele à direita sobre arco em taupe */}
          <div className="lg:col-span-5 lg:col-start-8">
            <div className="mx-auto max-w-[440px] rounded-t-[999px] bg-taupe p-4 pb-0">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[999px] bg-linho">
                <Image
                  src={hero.image}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1023px) 92vw, 420px"
                  className="object-cover saturate-[0.9]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 photo-grain"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
