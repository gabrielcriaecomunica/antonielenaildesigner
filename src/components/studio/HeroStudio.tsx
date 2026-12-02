import React from "react";
import Link from "next/link";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function HeroStudio() {
  const { hero } = STUDIO_CONTENT;

  return (
    <section className="relative bg-porcelana pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 items-start gap-12 md:grid-cols-12 md:gap-8">
          {/* Coluna editorial esquerda */}
          <div className="md:col-span-7 md:pt-10 lg:pt-16">
            <RevealBlock immediate>
              <p className="editorial-label text-taupe-escuro mb-6">
                {hero.label}
              </p>
            </RevealBlock>

            <RevealLines
              as="h1"
              immediate
              className="display-h1 text-cacau"
              lines={[
                <React.Fragment key="l1">{hero.titleBefore}</React.Fragment>,
                <React.Fragment key="l2">
                  <em className="italic">{hero.titleItalic}</em>
                  {hero.titleAfter}
                </React.Fragment>,
              ]}
            />

            <RevealBlock immediate delay={0.14}>
              <p className="mt-8 max-w-md text-base md:text-lg leading-relaxed text-taupe-escuro">
                {hero.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.2}>
              <div className="mt-10 flex flex-wrap items-center gap-7">
                <EditorialButton href={buildWhatsAppUrl()} external>
                  {hero.primaryCta}
                </EditorialButton>

                <Link
                  href="#galeria"
                  className="link-underline link-underline-resting py-2 editorial-label text-cacau"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </RevealBlock>
          </div>

          {/* Foto vertical direita — sangra para a borda direita e invade a próxima seção */}
          <div className="md:col-span-5 md:-mr-16 lg:-mr-[max(4rem,calc((100vw-1440px)/2+4rem))] md:-mb-36 relative z-10">
            <EditorialImage
              src={hero.image}
              alt={hero.imageAlt}
              aspect="3/4"
              priority
              cursorView
              sizes="(max-width: 767px) 100vw, 46vw"
              caption={hero.imageCaption}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
