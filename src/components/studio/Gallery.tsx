"use client";

import React, { useRef, useState } from "react";
import { STUDIO_CONTENT, SITE_CONFIG } from "@/data/content";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";
import { ArrowRightIcon } from "../Icons";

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
      className="bg-linho py-20 md:py-28 scroll-mt-20 overflow-x-clip"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 md:mb-16">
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
                  {gallery.titlePrefix}
                  <em className="italic">{gallery.titleItalic}</em>
                </React.Fragment>,
                <React.Fragment key="g2">
                  {gallery.titleSuffix}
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
            <div key={item.id} className="w-[80vw] shrink-0 snap-center">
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

        {/* Desktop: Grid equilibrado de 3 colunas sem vazios excessivos */}
        <div className="hidden md:grid md:grid-cols-3 md:gap-8">
          {gallery.items.map((item) => (
            <div key={item.id} className="group">
              <EditorialImage
                src={item.src}
                alt={item.alt}
                aspect={item.aspect}
                sizes="(max-width: 1280px) 30vw, 400px"
                cursorView
              />
              <div className="mt-3 flex items-baseline justify-between gap-3 border-b border-areia/70 pb-3">
                <span className="text-sm text-cacau">{item.caption}</span>
                <span className="editorial-label text-[10px] text-taupe-escuro shrink-0">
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
