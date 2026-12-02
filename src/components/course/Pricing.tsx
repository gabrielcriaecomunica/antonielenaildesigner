import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { LockIcon } from "../Icons";
import { RevealBlock } from "../MotionPrimitives";

export function Pricing() {
  const { enrollment, checkoutUrl } = COURSE_CONTENT;

  return (
    <section className="bg-espresso text-branco section-spacing">
      <div className="site-container">
        <SectionHeader
          eyebrow={enrollment.eyebrow}
          titlePrefix={enrollment.titlePrefix}
          titleItalic={enrollment.titleItalic}
          titleSuffix={enrollment.titleSuffix}
          supporting={enrollment.supporting}
          tone="dark"
          align="center"
          className="mb-14"
        />

        <RevealBlock>
          <div className="mx-auto max-w-2xl editorial-card border border-areia bg-porcelana text-cacau">
            <p className="editorial-label text-taupe-escuro mb-3">
              {enrollment.courseName}
            </p>

            <div className="border-b border-areia pb-7">
              <p className="font-serif text-4xl md:text-5xl leading-none text-cacau">
                {enrollment.installmentPrice}
              </p>
              <p className="mt-3 text-[17px] text-taupe-escuro">
                {enrollment.cashPrice}
              </p>
            </div>

            <ul className="divide-y divide-areia border-b border-areia my-7">
              {enrollment.includes.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-baseline gap-4 py-4 text-[17px] text-cacau"
                >
                  <span className="editorial-numeral text-sm text-taupe shrink-0">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <CTAButton
              href={checkoutUrl}
              external
              variant="primary"
              className="w-full"
            >
              {enrollment.cta}
            </CTAButton>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs text-taupe-escuro">
              <span className="inline-flex items-center gap-1.5 font-medium text-cacau">
                <LockIcon className="h-3.5 w-3.5 text-taupe" />
                <span>{enrollment.securityNote}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>{enrollment.paymentMethods.join(" · ")}</span>
            </div>
          </div>
        </RevealBlock>
      </div>
    </section>
  );
}
