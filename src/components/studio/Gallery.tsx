"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import {
  GalleryCategory,
  GalleryItem,
  SITE_CONFIG,
  STUDIO_CONTENT,
  buildWhatsAppUrl,
} from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { EditorialImage } from "../EditorialImage";
import { CTAButton } from "../CTAButton";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon } from "../Icons";

export function Gallery() {
  const { results } = STUDIO_CONTENT;
  const [activeFilter, setActiveFilter] = useState<GalleryCategory>("Todos");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const filteredItems =
    activeFilter === "Todos"
      ? results.items
      : results.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!lightboxItem) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setLightboxItem(null);
      } else if (event.key === "ArrowRight") {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(filteredItems[(idx + 1) % filteredItems.length]);
        }
      } else if (event.key === "ArrowLeft") {
        const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
        if (idx >= 0) {
          setLightboxItem(
            filteredItems[
              (idx - 1 + filteredItems.length) % filteredItems.length
            ]
          );
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKey);
    };
  }, [lightboxItem, filteredItems]);

  const navigateLightbox = (direction: 1 | -1) => {
    if (!lightboxItem || filteredItems.length === 0) return;
    const idx = filteredItems.findIndex((i) => i.id === lightboxItem.id);
    const nextIdx =
      (idx + direction + filteredItems.length) % filteredItems.length;
    setLightboxItem(filteredItems[nextIdx]);
  };

  return (
    <section id="resultados" className="bg-linho section-spacing scroll-mt-20">
      <div className="site-container">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between mb-12">
          <SectionHeader
            eyebrow={results.eyebrow}
            titlePrefix={results.titlePrefix}
            titleItalic={results.titleItalic}
            titleSuffix={results.titleSuffix}
            supporting={results.supporting}
          />

          {/* Filtros em texto com sublinhado na categoria ativa */}
          <div
            role="tablist"
            aria-label="Filtrar resultados por categoria"
            className="flex flex-wrap items-center gap-6"
          >
            {results.filters.map((filter) => {
              const active = filter === activeFilter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`link-underline py-1 editorial-label transition-colors duration-300 ${
                    active
                      ? "link-underline-active text-cacau"
                      : "text-taupe-escuro hover:text-cacau"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid regular: 3 colunas no desktop, 2 no mobile, todas 4:5 */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-8">
          {filteredItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxItem(item)}
              aria-label={`Ampliar foto: ${item.caption}`}
              className="group text-left"
            >
              <EditorialImage
                src={item.src}
                alt={item.alt}
                aspect="4/5"
                sizes="(max-width: 767px) 46vw, 30vw"
                className="transition-transform duration-300 group-hover:opacity-95"
              />
              <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <span className="text-sm text-cacau">{item.caption}</span>
                <span className="editorial-label text-[10px] text-taupe-escuro shrink-0">
                  {item.category}
                </span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-t border-areia pt-8">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline link-underline-active inline-flex items-center gap-3 editorial-label text-cacau py-1"
          >
            <span>{results.cta}</span>
            <ArrowRightIcon className="h-3.5 w-3.5" />
          </a>

          <CTAButton href={buildWhatsAppUrl()} external variant="primary">
            AGENDAR HORÁRIO
          </CTAButton>
        </div>
      </div>

      {/* Lightbox */}
      {lightboxItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.caption}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/90 p-5 md:p-10"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-[4px] border border-branco/15 bg-porcelana p-4 md:p-6"
          >
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="editorial-label text-[10px] text-taupe-escuro">
                  {lightboxItem.category}
                </p>
                <p className="font-serif text-xl text-cacau">
                  {lightboxItem.caption}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Fechar visualização"
                className="inline-flex h-10 w-10 items-center justify-center border border-areia rounded-[2px] text-cacau hover:border-taupe"
              >
                <CloseIcon className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[4px] bg-linho border border-areia">
              <Image
                src={lightboxItem.src}
                alt={lightboxItem.alt}
                fill
                sizes="(max-width: 767px) 90vw, 560px"
                className="object-cover saturate-[0.9]"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => navigateLightbox(-1)}
                aria-label="Foto anterior"
                className="inline-flex items-center gap-2 editorial-label text-cacau py-2"
              >
                <ArrowLeftIcon className="h-4 w-4" />
                <span>Anterior</span>
              </button>

              <button
                type="button"
                onClick={() => navigateLightbox(1)}
                aria-label="Próxima foto"
                className="inline-flex items-center gap-2 editorial-label text-cacau py-2"
              >
                <span>Próxima</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
