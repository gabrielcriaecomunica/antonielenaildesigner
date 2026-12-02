import React from "react";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { CTAButton } from "../CTAButton";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock } from "../MotionPrimitives";

export function HeroStudio() {
  const { hero } = STUDIO_CONTENT;

  return (
    <section className="bg-porcelana pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Esquerda: 5 colunas */}
          <div className="lg:col-span-5">
            <RevealBlock immediate>
              <p className="editorial-label text-taupe-escuro mb-5">
                {hero.eyebrow}
              </p>

              <h1 className="display-h1 text-cacau">
                {hero.titlePrefix}
                <em className="italic">{hero.titleItalic}</em>
                {hero.titleSuffix}
              </h1>

              <p className="mt-6 text-[17px] leading-[1.65] text-taupe-escuro">
                {hero.supporting}
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <CTAButton href={buildWhatsAppUrl()} external variant="primary">
                  {hero.primaryCta}
                </CTAButton>

                <CTAButton href="#servicos" variant="secondary">
                  {hero.secondaryCta}
                </CTAButton>
              </div>
            </RevealBlock>
          </div>

          {/* Direita: 6 colunas (col 7 a 12) */}
          <div className="lg:col-span-6 lg:col-start-7">
            <EditorialImage
              src={hero.image}
              alt={hero.imageAlt}
              aspect="3/4"
              priority
              sizes="(max-width: 1023px) 100vw, 48vw"
            />
          </div>
        </div>

        {/* Faixa fina abaixo do hero com 3 itens separados por linhas verticais */}
        <RevealBlock immediate delay={0.12}>
          <div className="mt-14 border-t border-b border-areia py-6">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:gap-0 md:divide-x md:divide-areia">
              {hero.highlights.map((item, idx) => (
                <div
                  key={item.number}
                  className={`flex items-baseline gap-4 ${
                    idx === 0
                      ? "md:pr-8"
                      : idx === 1
                      ? "md:px-8"
                      : "md:pl-8"
                  }`}
                >
                  <span className="editorial-numeral text-xl text-taupe shrink-0">
                    {item.number}
                  </span>
                  <span className="text-[17px] text-cacau">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
