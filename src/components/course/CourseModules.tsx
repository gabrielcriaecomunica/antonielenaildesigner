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
    <section id="modulos" className="bg-linho py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
          <div className="lg:col-span-6">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {modules.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau"
              lines={[
                <React.Fragment key="cm1">
                  {modules.titlePrefix}
                  <em className="italic">{modules.titleItalic}</em>
                </React.Fragment>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <RevealBlock>
              <p className="text-base text-taupe-escuro leading-relaxed">
                {modules.subtitle}
              </p>
            </RevealBlock>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Coluna esquerda: Módulos certinhos em accordion editorial */}
          <div className="lg:col-span-7 border-b border-areia">
            {modules.items.map((mod, idx) => {
              const isOpen = idx === openIndex;
              const panelId = `modulo-painel-${idx}`;
              const buttonId = `modulo-btn-${idx}`;

              return (
                <div
                  key={mod.number + mod.title}
                  className={`border-t border-areia transition-colors duration-300 ${
                    isOpen
                      ? "bg-porcelana/80 border-l-2 border-l-taupe pl-5 pr-4"
                      : "hover:bg-porcelana/40 px-1"
                  }`}
                >
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(idx)}
                    className="flex w-full items-center justify-between gap-4 py-6 text-left"
                  >
                    <div className="flex flex-wrap items-baseline gap-x-5 gap-y-2">
                      {mod.isBonus ? (
                        <span className="inline-block border border-taupe px-2.5 py-0.5 rounded-[2px] editorial-label text-[10px] text-taupe">
                          Bônus
                        </span>
                      ) : (
                        <span className="editorial-numeral text-2xl text-taupe w-8 shrink-0">
                          {mod.number}
                        </span>
                      )}

                      <span className="font-serif text-2xl md:text-[1.8rem] leading-tight text-cacau">
                        {mod.title}
                      </span>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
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
                      className="pb-7 md:pl-[3.25rem]"
                    >
                      <p className="sm:hidden editorial-label text-taupe-escuro mb-3">
                        {mod.lessons}
                      </p>
                      <p className="max-w-xl text-base leading-relaxed text-cacau/90 mb-5">
                        {mod.description}
                      </p>

                      {/* Tópicos detalhados do módulo */}
                      <ul className="border-t border-areia/70 divide-y divide-areia/60">
                        {mod.topics.map((topic, tIdx) => (
                          <li
                            key={tIdx}
                            className="py-2.5 text-sm text-taupe-escuro flex items-baseline gap-3"
                          >
                            <span className="editorial-numeral text-xs text-taupe">
                              0{tIdx + 1}
                            </span>
                            <span>{topic}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Imagem no mobile dentro do módulo aberto */}
                      <div className="mt-5 lg:hidden relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[2px] border border-areia bg-porcelana">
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

          {/* Coluna direita (desktop): ficha sticky do módulo ativo */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="border border-areia bg-porcelana p-4 rounded-[2px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-linho">
                <Image
                  key={activeModule.image}
                  src={activeModule.image}
                  alt={activeModule.imageAlt}
                  fill
                  sizes="(max-width: 1280px) 38vw, 480px"
                  className="object-cover saturate-[0.9] contrast-[0.98]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 photo-grain"
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 px-1">
                <div>
                  <span className="editorial-numeral text-base text-taupe mr-2">
                    {activeModule.isBonus ? "Bônus" : activeModule.number}
                  </span>
                  <span className="font-serif text-xl text-cacau">
                    {activeModule.title}
                  </span>
                </div>
                <span className="editorial-label text-taupe-escuro shrink-0">
                  {activeModule.lessons}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
