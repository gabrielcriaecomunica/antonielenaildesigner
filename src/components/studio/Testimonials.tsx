"use client";

import React, { useState } from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { ArrowLeftIcon, ArrowRightIcon } from "../Icons";
import { RevealBlock } from "../MotionPrimitives";

export function Testimonials() {
  const { testimonials } = STUDIO_CONTENT;
  const [index, setIndex] = useState(0);

  const total = testimonials.items.length;
  const current = testimonials.items[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % total);
  };

  return (
    <section className="bg-porcelana py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12 border-t border-areia pt-14">
          <div className="md:col-span-3">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro">
                {testimonials.label}
              </p>
              <p className="mt-2 text-xs text-taupe-escuro/75">
                {testimonials.note}
              </p>
            </RevealBlock>
          </div>

          <div className="md:col-span-8 md:col-start-5">
            <blockquote
              aria-live="polite"
              className="font-serif text-[1.6rem] md:text-[2.25rem] leading-[1.28] tracking-[-0.015em] text-cacau min-h-[140px]"
            >
              “{current.quote}”
            </blockquote>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-areia pt-6">
              <div>
                <p className="font-serif text-xl text-cacau">
                  {current.client}
                </p>
                <p className="editorial-label text-taupe-escuro mt-1">
                  {current.service}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="editorial-numeral text-lg text-taupe mr-2">
                  0{index + 1} / 0{total}
                </span>

                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Depoimento anterior"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-areia text-cacau transition-colors duration-300 hover:border-taupe hover:bg-linho"
                >
                  <ArrowLeftIcon className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Próximo depoimento"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-areia text-cacau transition-colors duration-300 hover:border-taupe hover:bg-linho"
                >
                  <ArrowRightIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
