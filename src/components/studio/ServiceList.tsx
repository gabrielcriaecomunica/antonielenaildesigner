"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { STUDIO_CONTENT, ServiceItem } from "@/data/content";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function ServiceList() {
  const { services } = STUDIO_CONTENT;
  const [hoveredService, setHoveredService] = useState<ServiceItem | null>(
    null
  );
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [canHoverPreview, setCanHoverPreview] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      setCanHoverPreview(fine.matches && !reduced.matches);
    };

    update();
    fine.addEventListener("change", update);
    reduced.addEventListener("change", update);

    return () => {
      fine.removeEventListener("change", update);
      reduced.removeEventListener("change", update);
    };
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!canHoverPreview) return;
    setCursorPos({ x: event.clientX, y: event.clientY });
  };

  return (
    <section
      id="servicos"
      className="relative bg-porcelana py-24 md:py-44 scroll-mt-20"
      onMouseMove={handleMouseMove}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 mb-14 md:mb-20">
          <div className="md:col-span-5">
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
          <div className="md:col-span-4 md:col-start-9 md:self-end">
            <RevealBlock>
              <p className="text-sm text-taupe-escuro leading-relaxed">
                Atendimento individual com preparo minucioso da lâmina, materiais
                esterilizados e tempo reservado sem pressa.
              </p>
            </RevealBlock>
          </div>
        </div>

        {/* Lista editorial numerada */}
        <div className="border-b border-areia">
          {services.items.map((item) => (
            <div
              key={item.number}
              onMouseEnter={() => canHoverPreview && setHoveredService(item)}
              onMouseLeave={() => setHoveredService(null)}
              className="group grid grid-cols-1 gap-4 border-t border-areia py-8 md:grid-cols-12 md:items-baseline md:gap-8 md:py-10 transition-colors duration-300 hover:bg-linho/50"
            >
              <div className="flex items-baseline gap-6 md:col-span-5">
                <span className="editorial-numeral text-2xl md:text-3xl text-taupe shrink-0">
                  {item.number}
                </span>
                <h3 className="font-serif text-2xl md:text-[2rem] leading-tight text-cacau transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] md:group-hover:translate-x-2">
                  {item.title}
                </h3>
              </div>

              <p className="text-base text-taupe-escuro leading-relaxed md:col-span-4">
                {item.description}
              </p>

              <div className="flex items-baseline justify-between gap-4 md:col-span-3 md:justify-end md:text-right">
                <span className="editorial-label text-taupe-escuro">
                  {item.duration}
                </span>
                <span className="font-serif text-lg text-cacau">
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Nota discreta de outros serviços */}
        <RevealBlock delay={0.1}>
          <p className="mt-10 text-sm text-taupe-escuro leading-relaxed">
            {services.otherServicesNote}
          </p>
        </RevealBlock>
      </div>

      {/* Preview flutuante no desktop ao passar o mouse na linha */}
      {canHoverPreview && hoveredService ? (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-30 hidden md:block"
          style={{
            transform: `translate3d(${cursorPos.x + 24}px, ${
              cursorPos.y - 120
            }px, 0)`,
          }}
        >
          <div className="relative h-[225px] w-[180px] overflow-hidden rounded-[2px] border border-areia bg-linho shadow-[0_1px_2px_rgba(58,46,39,0.06)]">
            <Image
              src={hoveredService.image}
              alt={hoveredService.imageAlt}
              fill
              sizes="180px"
              className="object-cover saturate-[0.9]"
            />
            <div className="pointer-events-none absolute inset-0 photo-grain" />
          </div>
        </div>
      ) : null}
    </section>
  );
}
