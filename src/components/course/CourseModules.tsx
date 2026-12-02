"use client";

import React, { useState } from "react";
import Image from "next/image";
import { COURSE_CONTENT } from "@/data/content";
import { PlusMinusIcon } from "../Icons";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function CourseModules() {
  const { modules } = COURSE_CONTENT;
  const [openIndex, setOpenIndex] = useState(0);

  const activeModule = modules.items[openIndex] ?? modules.items[0];

  return (
    <section id="modulos" className="bg-linho py-24 md:py-44 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="mb-16 md:mb-24">
          <RevealBlock>
            <p className="editorial-label text-taupe-escuro mb-4">
              {modules.label}
            </p>
          </RevealBlock>
          <RevealLines
            as="h2"
            className="display-h2 text-cacau max-w-xl"
            lines={[
              <React.Fragment key="cm1">
                {modules.titlePrefix}
                <em className="italic">{modules.titleItalic}</em>
              </React.Fragment>,
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Coluna esquerda: Accordion editorial numerado */}
          <div className="lg:col-span-7 border-b border-areia">
            {modules.items.map((mod, idx) => {
              const isOpen = idx === openIndex;
              const panelId = `modulo-painel-${idx}`;
              const buttonId = `modulo-btn-${idx}`;

              return (
                <div key={mod.number + mod.title} className="border-t border-areia">
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 py-7 text-left transition-colors duration-300 hover:text-taupe-escuro"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                      {mod.isBonus ? (
                        <span className="inline-block border border-taupe px-2.5 py-0.5 rounded-[2px] editorial-label text-[10px] text-taupe">
                          Bônus
                        </span>
                      ) : (
                        <span className="editorial-numeral text-2xl text-taupe w-9 shrink-0">
                          {mod.number}
                        </span>
                      )}

                      <span className="font-serif text-2xl md:text-[1.85rem] leading-tight text-cacau">
                        {mod.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-5 shrink-0">
                      <span className="hidden sm:inline editorial-label text-taupe-escuro">
                        {mod.lessons}
                      </span>
                      <PlusMinusIcon open={isOpen} className="h-4 w-4 text-cacau" />
                    </div>
                  </button>

                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="pb-8 md:pl-[3.75rem]"
                    >
                      <p className="sm:hidden editorial-label text-taupe-escuro mb-3">
                        {mod.lessons}
                      </p>
                      <p className="max-w-xl text-base leading-relaxed text-taupe-escuro">
                        {mod.description}
                      </p>

                      {/* Imagem no mobile dentro do painel aberto */}
                      <div className="mt-6 lg:hidden relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[2px] bg-porcelana">
                        <Image
                          src={mod.image}
                          alt={mod.imageAlt}
                          fill
                          sizes="320px"
                          className="object-cover saturate-[0.9]"
                        />
                        <div className="pointer-events-none absolute inset-0 photo-grain" />
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Coluna direita (desktop): imagem correspondente fixa (sticky) */}
          <div className="hidden lg:block lg:col-span-4 lg:col-start-9 sticky top-28">
            <figure>
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-porcelana border border-areia">
                <Image
                  key={activeModule.image}
                  src={activeModule.image}
                  alt={activeModule.imageAlt}
                  fill
                  sizes="(max-width: 1280px) 36vw, 420px"
                  className="object-cover saturate-[0.9] contrast-[0.98] transition-opacity duration-500"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 photo-grain"
                />
              </div>
              <figcaption className="mt-4 flex items-baseline justify-between gap-4 border-t border-areia pt-3">
                <span className="text-sm text-cacau">
                  {activeModule.isBonus
                    ? `Bônus · ${activeModule.title}`
                    : `${activeModule.number} · ${activeModule.title}`}
                </span>
                <span className="editorial-label text-taupe-escuro shrink-0">
                  {activeModule.lessons}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
