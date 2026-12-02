import React from "react";
import { STUDIO_CONTENT } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { EditorialImage } from "../EditorialImage";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";

export function CourseBanner() {
  const { courseCallout } = STUDIO_CONTENT;

  return (
    <section className="bg-espresso text-branco section-spacing">
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <EditorialImage
              src={courseCallout.image}
              alt={courseCallout.imageAlt}
              aspect="4/5"
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="border-branco/15"
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeader
              eyebrow={courseCallout.eyebrow}
              titlePrefix={courseCallout.titlePrefix}
              titleItalic={courseCallout.titleItalic}
              titleSuffix={courseCallout.titleSuffix}
              supporting={courseCallout.supporting}
              tone="dark"
            />

            <RevealBlock className="mt-10">
              <CTAButton href="/curso" variant="primary">
                {courseCallout.cta}
              </CTAButton>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
