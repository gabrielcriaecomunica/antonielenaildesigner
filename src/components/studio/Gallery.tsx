"use client";

import React, { useRef, useState } from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";
import { ArrowRightIcon } from "../Icons";
import { SITE_CONFIG } from "@/data/content";

export function Gallery() {
  const { gallery } = STUDIO_CONTENT;
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(1);

  const handleMobileScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const width = el.clientWidth;
    if (width === 0) return;
    const cardWidth = width * 0.82;
    const index = Math.round(el.scrollLeft / cardWidth) + 1;
    const clamped = Math.min(Math.max(index, 1), gallery.items.length);
    setActiveSlide(clamped);
  };

  const formatCounter = (value: number) =>
    value < 10 ? `0${value}` : `${value}`;

  return (
    <section
      id="galeria"
      className="bg-linho py-24 md:py-44 scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 md:mb-20">
          <div>
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {gallery.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau max-w-2xl"
              lines={[
                <React.Fragment key="g1">
                  {gallery.statementPrefix}
                  <em className="italic">{gallery.statementItalic}</em>
                </React.Fragment>,
                <React.Fragment key="g2">
                  {gallery.statementSuffix}
                </React.Fragment>,
              ]}
            />
          </div>

          <div className="flex items-center justify-between md:justify-end">
            <span className="editorial-numeral text-xl text-taupe md:hidden">
              {formatCounter(activeSlide)} / {formatCounter(gallery.items.length)}
            </span>

            <a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="link-underline link-underline-resting hidden md:inline-flex items-center gap-3 editorial-label text-cacau py-1"
            >
              <span>{gallery.instagramCta}</span>
              <ArrowRightIcon className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Mobile: Carrossel nativo com scroll-snap e contador */}
        <div
          ref={scrollContainerRef}
          onScroll={handleMobileScroll}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 md:hidden"
        >
          {gallery.items.map((item) => (
            <div
              key={item.id}
              className="w-[80vw] shrink-0 snap-center"
            >
              <EditorialImage
                src={item.src}
                alt={item.alt}
                aspect={item.aspect}
                sizes="80vw"
                caption={`${item.caption} · ${item.service}`}
              />
            </div>
          ))}
        </div>

        {/* Desktop: Grid assimétrico editorial atravessado por frase em Bodoni */}
        <div className="hidden md:grid md:grid-cols-12 md:gap-x-8 md:gap-y-12 items-start">
          {gallery.items.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className={`${item.colSpanDesktop} ${item.offsetDesktop} relative group`}
            >
              <EditorialImage
                src={item.src}
                alt={item.alt}
                aspect={item.aspect}
                sizes="(max-width: 1280px) 42vw, 34vw"
                cursorView
              />
              <div className="pointer-events-none mt-3 flex items-baseline justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm text-cacau">{item.caption}</span>
                <span className="editorial-label text-taupe-escuro">
                  {item.service}
                </span>
              </div>
            </div>
          ))}

          {/* Frase grande em Bodoni atravessando o grid */}
          <div className="col-span-10 col-start-2 my-14 border-y border-areia py-12">
            <p className="font-serif text-[2.4rem] lg:text-[3.3rem] leading-[1.12] tracking-[-0.015em] text-cacau">
              Cada mão pede uma <em className="italic">proporção</em>, nunca uma
              fórmula pronta.
            </p>
          </div>

          {gallery.items.slice(4).map((item) => (
            <div
              key={item.id}
              className={`${item.colSpanDesktop} ${item.offsetDesktop} relative group`}
            >
              <EditorialImage
                src={item.src}
                alt={item.alt}
                aspect={item.aspect}
                sizes="(max-width: 1280px) 36vw, 28vw"
                cursorView
              />
              <div className="pointer-events-none mt-3 flex items-baseline justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="text-sm text-cacau">{item.caption}</span>
                <span className="editorial-label text-taupe-escuro">
                  {item.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Link Instagram no mobile */}
        <div className="mt-10 md:hidden">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline link-underline-resting inline-flex items-center gap-3 editorial-label text-cacau py-1"
          >
            <span>{gallery.instagramCta}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
