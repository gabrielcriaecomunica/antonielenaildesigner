import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function Pricing() {
  const { pricing, checkoutUrl } = COURSE_CONTENT;

  return (
    <section
      id="investimento"
      className="bg-linho py-20 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
          <div className="md:col-span-5">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {pricing.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau"
              lines={[
                <React.Fragment key="pr1">
                  {pricing.titlePrefix}
                  <em className="italic">{pricing.titleItalic}</em>
                </React.Fragment>,
              ]}
            />
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <RevealBlock delay={0.08}>
              <div className="border border-areia bg-porcelana p-8 md:p-12 rounded-[2px]">
                <p className="editorial-label text-taupe-escuro mb-3">
                  {pricing.courseName}
                </p>

                <div className="border-b border-areia pb-8">
                  <p className="font-serif text-[2.4rem] md:text-[3.4rem] leading-none text-cacau">
                    {pricing.installmentLabel}
                  </p>
                  <p className="mt-3 text-base text-taupe-escuro">
                    {pricing.cashPriceLabel}
                  </p>
                </div>

                <ul className="divide-y divide-areia border-b border-areia my-8">
                  {pricing.includes.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-baseline gap-4 py-4 text-base text-cacau"
                    >
                      <span className="editorial-numeral text-sm text-taupe shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <EditorialButton
                  href={checkoutUrl}
                  external
                  className="w-full"
                >
                  {pricing.cta}
                </EditorialButton>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
