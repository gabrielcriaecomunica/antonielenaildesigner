"use client";

import React, { useState } from "react";
import { COURSE_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { ArrowRightIcon, PlusMinusIcon } from "../Icons";

export function FAQ() {
  const { faq } = COURSE_CONTENT;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="duvidas" className="bg-porcelana section-spacing scroll-mt-20">
      <div className="site-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow={faq.eyebrow}
              titlePrefix={faq.titlePrefix}
              titleItalic={faq.titleItalic}
              titleSuffix={faq.titleSuffix}
              supporting={faq.supporting}
            />
          </div>

          <div className="lg:col-span-7 border-b border-areia">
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
                    <div id={panelId} role="region" aria-labelledby={btnId} className="pb-6">
                      <p className="text-[17px] leading-[1.65] text-taupe-escuro">
                        {item.answer}
                      </p>
                    </div>
                  ) : null}
                </div>
              );
            })}

            <div className="border-t border-areia pt-8 mt-4">
              <a
                href={buildWhatsAppUrl(faq.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline link-underline-active inline-flex items-center gap-3 text-[17px] text-cacau py-1"
              >
                <span>{faq.whatsappPrompt}</span>
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
