import React from "react";
import Link from "next/link";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function HeroStudio() {
  const { hero } = STUDIO_CONTENT;

  return (
    <section className="relative bg-porcelana pt-28 pb-16 md:pt-32 md:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Coluna editorial esquerda */}
          <div className="lg:col-span-6">
            <RevealBlock immediate>
              <p className="editorial-label text-taupe-escuro mb-5">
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

            <RevealBlock immediate delay={0.12}>
              <p className="mt-7 max-w-lg text-base md:text-lg leading-relaxed text-taupe-escuro">
                {hero.subtitle}
              </p>
            </RevealBlock>

            <RevealBlock immediate delay={0.18}>
              <div className="mt-9 flex flex-wrap items-center gap-7">
                <EditorialButton href={buildWhatsAppUrl()} external>
                  {hero.primaryCta}
                </EditorialButton>

                <Link
                  href="#servicos"
                  className="link-underline link-underline-resting py-2 editorial-label text-cacau"
                >
                  {hero.secondaryCta}
                </Link>
              </div>
            </RevealBlock>

            {/* Barra de atributos essenciais */}
            <RevealBlock immediate delay={0.24}>
              <dl className="mt-12 grid grid-cols-1 gap-5 border-t border-areia pt-7 sm:grid-cols-3 sm:gap-6">
                {hero.highlights.map((item) => (
                  <div key={item.label}>
                    <dt className="editorial-label text-[10px] text-taupe-escuro">
                      {item.label}
                    </dt>
                    <dd className="mt-1.5 text-sm text-cacau leading-snug">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealBlock>
          </div>

          {/* Foto vertical direita em proporção equilibrada */}
          <div className="lg:col-span-5 lg:col-start-8">
            <EditorialImage
              src={hero.image}
              alt={hero.imageAlt}
              aspect="3/4"
              priority
              cursorView
              sizes="(max-width: 1023px) 100vw, 42vw"
              caption={hero.imageCaption}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
