"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { COURSE_CONTENT } from "@/data/content";
import { RevealBlock, RevealLines } from "../MotionPrimitives";
import { ArrowLeftIcon, ArrowRightIcon } from "../Icons";

export function BeforeAfterSlider() {
  const { results } = COURSE_CONTENT;
  const containerRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = (clientX: number) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const raw = ((clientX - rect.left) / rect.width) * 100;
    const clamped = Math.min(95, Math.max(5, Math.round(raw)));
    setPosition(clamped);
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    updateFromClientX(event.clientX);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    updateFromClientX(event.clientX);
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      setPosition((p) => Math.max(5, p - 4));
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      setPosition((p) => Math.min(95, p + 4));
    }
  };

  return (
    <section className="bg-linho py-24 md:py-44">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-center">
          <div className="md:col-span-5">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {results.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau mb-6"
              lines={[
                <React.Fragment key="ba1">
                  {results.titlePrefix}
                  <em className="italic">{results.titleItalic}</em>
                </React.Fragment>,
              ]}
            />
            <RevealBlock delay={0.08}>
              <p className="text-base md:text-lg leading-relaxed text-taupe-escuro max-w-md">
                {results.description}
              </p>
            </RevealBlock>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <div
              ref={containerRef}
              role="slider"
              tabIndex={0}
              aria-label="Comparador de resultado antes e depois"
              aria-valuemin={5}
              aria-valuemax={95}
              aria-valuenow={position}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onKeyDown={handleKeyDown}
              className="relative aspect-[4/5] w-full max-w-[540px] md:ml-auto select-none overflow-hidden rounded-[2px] border border-areia bg-porcelana touch-none cursor-ew-resize"
            >
              {/* Imagem Depois (base) */}
              <Image
                src={results.afterImage}
                alt={results.afterAlt}
                fill
                sizes="(max-width: 767px) 100vw, 540px"
                className="object-cover saturate-[0.9] pointer-events-none"
              />

              {/* Imagem Antes (recortada pelo slider) */}
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              >
                <Image
                  src={results.beforeImage}
                  alt={results.beforeAlt}
                  fill
                  sizes="(max-width: 767px) 100vw, 540px"
                  className="object-cover saturate-[0.9] pointer-events-none"
                />
              </div>

              {/* Grão 3% */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 photo-grain"
              />

              {/* Etiquetas fixas */}
              <span className="pointer-events-none absolute top-4 left-4 bg-porcelana/95 px-3 py-1 border border-areia rounded-[2px] editorial-label text-[10px] text-cacau">
                {results.beforeLabel}
              </span>
              <span className="pointer-events-none absolute top-4 right-4 bg-porcelana/95 px-3 py-1 border border-areia rounded-[2px] editorial-label text-[10px] text-cacau">
                {results.afterLabel}
              </span>

              {/* Linha divisória + pegador */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-px bg-taupe"
                style={{ left: `${position}%` }}
              >
                <div className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full bg-taupe text-branco shadow-[0_1px_2px_rgba(58,46,39,0.06)]">
                  <ArrowLeftIcon className="h-3 w-3 -mr-0.5" />
                  <ArrowRightIcon className="h-3 w-3 -ml-0.5" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
