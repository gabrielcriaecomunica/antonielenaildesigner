"use client";

import React, { useState } from "react";
import Image from "next/image";
import { STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { RevealBlock, RevealLines } from "../MotionPrimitives";
import { ArrowRightIcon } from "../Icons";

export function ServiceList() {
  const { services } = STUDIO_CONTENT;
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = services.items[activeIndex] ?? services.items[0];

  return (
    <section id="servicos" className="bg-linho py-20 md:py-28 scroll-mt-20">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        {/* Cabeçalho da seção */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end mb-12 md:mb-16">
          <div className="lg:col-span-6">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {services.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau"
              lines={[
                <React.Fragment key="s1">
                  {services.titlePrefix}
                  <em className="italic">{services.titleItalic}</em>
                </React.Fragment>,
              ]}
            />
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <RevealBlock>
              <p className="text-base text-taupe-escuro leading-relaxed">
                {services.subtitle}
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Vitrine editorial em 2 colunas */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Coluna esquerda: lista interativa de serviços */}
          <div className="lg:col-span-7 border-b border-areia">
            {services.items.map((item, idx) => {
              const isActive = idx === activeIndex;
              const serviceMessage = `Olá, Antoniele. Gostaria de agendar o serviço: ${item.title}.`;

              return (
                <div
                  key={item.number}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className={`border-t border-areia transition-colors duration-300 ${
                    isActive
                      ? "bg-porcelana/80 border-l-2 border-l-taupe pl-5 pr-4"
                      : "hover:bg-porcelana/40 px-1"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-expanded={isActive}
                    className="flex w-full items-baseline justify-between gap-4 py-6 text-left"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="editorial-numeral text-2xl text-taupe shrink-0">
                        {item.number}
                      </span>
                      <div>
                        <h3 className="font-serif text-2xl md:text-[1.85rem] leading-tight text-cacau">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm text-taupe-escuro">
                          {item.subtitle}
                        </p>
                      </div>
                    </div>

                    <span className="editorial-label text-taupe-escuro shrink-0">
                      {item.duration}
                    </span>
                  </button>

                  {isActive ? (
                    <div className="pb-6 pl-10 md:pl-12">
                      <p className="text-base leading-relaxed text-cacau/90 max-w-xl">
                        {item.description}
                      </p>

                      {/* Imagem no mobile para o serviço ativo */}
                      <div className="mt-5 lg:hidden relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[2px] border border-areia bg-porcelana">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          fill
                          sizes="320px"
                          className="object-cover saturate-[0.9]"
                        />
                        <div className="pointer-events-none absolute inset-0 photo-grain" />
                      </div>

                      <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-areia/70 pt-4">
                        <span className="font-serif text-base text-taupe-escuro">
                          Valor: {item.price}
                        </span>
                        <a
                          href={buildWhatsAppUrl(serviceMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link-underline link-underline-resting inline-flex items-center gap-2.5 editorial-label text-cacau py-1"
                        >
                          <span>Agendar {item.title}</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Coluna direita (desktop): foto fixa acompanhando o serviço ativo */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <div className="border border-areia bg-porcelana p-4 rounded-[2px]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2px] bg-linho">
                <Image
                  key={activeService.image}
                  src={activeService.image}
                  alt={activeService.imageAlt}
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
                    {activeService.number}
                  </span>
                  <span className="font-serif text-xl text-cacau">
                    {activeService.title}
                  </span>
                </div>
                <span className="editorial-label text-taupe-escuro">
                  Duração {activeService.duration}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Destaque para os demais serviços oferecidos no studio */}
        <RevealBlock delay={0.08}>
          <div className="mt-16 border border-areia bg-porcelana p-7 md:p-12 rounded-[2px]">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end border-b border-areia pb-8 mb-8">
              <div className="lg:col-span-6">
                <p className="editorial-label text-taupe-escuro mb-3">
                  {services.otherServices.label}
                </p>
                <h3 className="font-serif text-[1.9rem] md:text-[2.6rem] leading-[1.08] tracking-[-0.015em] text-cacau">
                  {services.otherServices.titlePrefix}
                  <em className="italic">
                    {services.otherServices.titleItalic}
                  </em>
                </h3>
              </div>
              <div className="lg:col-span-5 lg:col-start-8">
                <p className="text-base text-taupe-escuro leading-relaxed">
                  {services.otherServices.description}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 divide-y divide-areia md:grid-cols-2 md:divide-y-0 md:gap-x-10 lg:grid-cols-5 lg:gap-6">
              {services.otherServices.items.map((extra) => {
                const msg = `Olá, Antoniele. Gostaria de agendar: ${extra.title}.`;
                return (
                  <a
                    key={extra.number}
                    href={buildWhatsAppUrl(msg)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col justify-between py-5 md:py-4 md:border-t md:border-areia transition-colors duration-300 hover:border-taupe"
                  >
                    <div>
                      <span className="editorial-numeral text-xl text-taupe block mb-3">
                        {extra.number}
                      </span>
                      <h4 className="font-serif text-xl md:text-[1.35rem] leading-snug text-cacau mb-2">
                        {extra.title}
                      </h4>
                      <p className="text-sm leading-relaxed text-taupe-escuro">
                        {extra.description}
                      </p>
                    </div>

                    <span className="mt-4 inline-flex items-center gap-2 editorial-label text-[10px] text-cacau opacity-75 transition-opacity duration-300 group-hover:opacity-100">
                      <span>Agendar</span>
                      <ArrowRightIcon className="h-3 w-3 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </a>
                );
              })}
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
