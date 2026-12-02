import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { BeautyStudioScript } from "../BrandMark";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function TeacherBio() {
  const { teacher } = COURSE_CONTENT;

  return (
    <section className="bg-porcelana py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-10">
          <div className="lg:col-span-5">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {teacher.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau mb-8"
              lines={[
                <React.Fragment key="tb1">
                  {teacher.titlePrefix}
                  <em className="italic">{teacher.titleItalic}</em>
                </React.Fragment>,
              ]}
            />

            <div className="flex flex-col gap-5">
              {teacher.paragraphs.map((paragraph, idx) => (
                <RevealBlock key={idx} delay={0.06 * (idx + 1)}>
                  <p className="text-base md:text-lg leading-relaxed text-taupe-escuro">
                    {paragraph}
                  </p>
                </RevealBlock>
              ))}
            </div>

            <RevealBlock delay={0.18}>
              <div className="mt-8 pt-6 border-t border-areia inline-block">
                <BeautyStudioScript className="h-8 w-auto" />
              </div>
            </RevealBlock>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 grid grid-cols-2 gap-5 md:gap-6">
            {teacher.showcaseImages.map((img) => (
              <EditorialImage
                key={img.src}
                src={img.src}
                alt={img.alt}
                aspect="3/4"
                cursorView
                sizes="(max-width: 1023px) 46vw, 24vw"
                caption={img.caption}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
