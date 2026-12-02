import React from "react";
import { COURSE_CONTENT } from "@/data/content";
import { EditorialImage } from "../EditorialImage";
import { RevealBlock, RevealLines } from "../MotionPrimitives";

export function TeacherBio() {
  const { teacher } = COURSE_CONTENT;

  return (
    <section className="bg-porcelana py-24 md:py-44">
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-center md:gap-10">
          <div className="md:col-span-5">
            <EditorialImage
              src={teacher.image}
              alt={teacher.imageAlt}
              aspect="3/4"
              cursorView
              sizes="(max-width: 767px) 100vw, 40vw"
              caption={teacher.imageCaption}
            />
          </div>

          <div className="md:col-span-6 md:col-start-7">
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

            <div className="flex flex-col gap-6">
              {teacher.paragraphs.map((paragraph, idx) => (
                <RevealBlock key={idx} delay={0.06 * (idx + 1)}>
                  <p className="text-base md:text-lg leading-relaxed text-taupe-escuro">
                    {paragraph}
                  </p>
                </RevealBlock>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
