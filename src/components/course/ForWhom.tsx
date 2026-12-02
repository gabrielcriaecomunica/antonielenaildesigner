import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function ForWhom() {
  const { audience } = COURSE_CONTENT;

  return (
    <section className="bg-porcelana py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="mb-12 md:mb-16">
          <RevealBlock>
            <p className="editorial-label text-taupe-escuro mb-4">
              {audience.label}
            </p>
          </RevealBlock>
          <RevealLines
            as="h2"
            className="display-h2 text-cacau max-w-xl"
            lines={[
              <React.Fragment key="fw1">
                {audience.titlePrefix}
                <em className="italic">{audience.titleItalic}</em>
              </React.Fragment>,
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {audience.columns.map((col, idx) => (
            <RevealBlock
              key={col.number}
              delay={idx * 0.08}
              className={`border-t border-areia pt-8 ${
                idx === 0 ? "md:col-span-5" : "md:col-span-5 md:col-start-7"
              }`}
            >
              <span className="editorial-numeral block text-3xl text-taupe mb-4">
                {col.number}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl leading-snug text-cacau mb-6">
                {col.title}
              </h3>

              <ul className="flex flex-col divide-y divide-areia/80 border-b border-areia/80">
                {col.points.map((point, pIdx) => (
                  <li
                    key={pIdx}
                    className="py-4 text-base leading-relaxed text-taupe-escuro"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </RevealBlock>
          ))}
        </div>
      </div>
    </section>
  );
}
