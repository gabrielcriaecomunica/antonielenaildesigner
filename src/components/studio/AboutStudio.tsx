import React from "react";
import Image from "next/image";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { BeautyStudioScript } from "../BrandMark";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { RevealBlock, RevealImage } from "../MotionPrimitives";

export function AboutStudio() {
  const { about } = STUDIO_CONTENT;

  return (
    <section id="sobre" className="bg-porcelana section-spacing scroll-mt-20">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-12">
          {/* Foto vertical à esquerda com frase curta sobreposta em Bodoni itálico */}
          <div className="lg:col-span-5">
            <RevealImage className="aspect-[3/4] w-full rounded-[4px] border border-areia bg-linho">
              <Image
                src={about.image}
                alt={about.imageAlt}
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
                  “{about.imageQuote}”
                </p>
              </div>
            </RevealImage>
          </div>

          {/* Direita: Etiqueta, H2, texto em primeira pessoa, 3 números, assinatura e CTA */}
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeader
              eyebrow={about.eyebrow}
              titlePrefix={about.titlePrefix}
              titleItalic={about.titleItalic}
              titleSuffix={about.titleSuffix}
              supporting={about.supporting}
              className="mb-8"
            />

            <RevealBlock className="flex flex-col gap-5">
              {about.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[17px] leading-[1.65] text-taupe-escuro"
                >
                  {paragraph}
                </p>
              ))}
            </RevealBlock>

            {/* Três credenciais em linha */}
            <RevealBlock delay={0.08}>
              <dl className="mt-8 grid grid-cols-3 gap-6 border-y border-areia py-6">
                {about.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-serif text-2xl md:text-3xl text-cacau">
                      {stat.value}
                    </dt>
                    <dd className="mt-1 text-xs md:text-sm text-taupe-escuro">
                      {stat.label}
                    </dd>
                  </div>
                ))}
              </dl>
            </RevealBlock>

            <RevealBlock delay={0.12}>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
                <BeautyStudioScript className="h-8 w-auto" />

                <CTAButton
                  href={buildWhatsAppUrl()}
                  external
                  variant="primary"
                >
                  {about.cta}
                </CTAButton>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
