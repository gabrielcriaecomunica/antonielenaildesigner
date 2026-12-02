"use client";

import React, { useState } from "react";
import { COURSE_CONTENT } from "@/data/content";
import { PlusMinusIcon } from "../Icons";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function FAQ() {
  const { faq } = COURSE_CONTENT;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-porcelana py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {faq.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau"
              lines={[
                <React.Fragment key="fq1">
                  {faq.titlePrefix}
                  <em className="italic">{faq.titleItalic}</em>
                </React.Fragment>,
              ]}
            />
          </div>

          <div className="md:col-span-7 md:col-start-6 border-b border-areia">
            {faq.items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const btnId = `faq-btn-${idx}`;

              return (
                <div key={idx} className="border-t border-areia">
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left transition-colors duration-300 hover:text-taupe-escuro"
                  >
                    <span className="font-serif text-xl md:text-2xl text-cacau leading-snug">
                      {item.question}
                    </span>
                    <PlusMinusIcon
                      open={isOpen}
                      className="h-4 w-4 shrink-0 text-cacau"
                    />
                  </button>

                  {isOpen ? (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      className="pb-6"
                    >
                      <p className="max-w-2xl text-base leading-relaxed text-taupe-escuro">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
