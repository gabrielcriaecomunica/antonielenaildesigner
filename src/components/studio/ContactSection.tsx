import React from "react";
import { SITE_CONFIG, STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { EditorialButton } from "../EditorialButton";
import { RevealBlock, RevealLines } from "../MotionPrimitives";
import { ArrowRightIcon } from "../Icons";

export function ContactSection() {
  const { contact } = STUDIO_CONTENT;
  const { address } = SITE_CONFIG;

  return (
    <section
      id="contato"
      className="bg-porcelana py-20 md:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12 md:items-start">
          <div className="md:col-span-6">
            <RevealBlock>
              <p className="editorial-label text-taupe-escuro mb-4">
                {contact.label}
              </p>
            </RevealBlock>
            <RevealLines
              as="h2"
              className="display-h2 text-cacau"
              lines={[
                <React.Fragment key="c1">
                  {contact.titlePrefix}
                  <em className="italic">{contact.titleItalic}</em>
                </React.Fragment>,
              ]}
            />
            <RevealBlock delay={0.08}>
              <p className="mt-6 max-w-md text-base md:text-lg leading-relaxed text-taupe-escuro">
                {contact.description}
              </p>
            </RevealBlock>

            <RevealBlock delay={0.14}>
              <div className="mt-9">
                <EditorialButton
                  href={buildWhatsAppUrl()}
                  external
                  className="w-full sm:w-auto sm:min-w-[280px]"
                >
                  {contact.cta}
                </EditorialButton>
              </div>
            </RevealBlock>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <RevealBlock delay={0.1}>
              <div className="border border-areia bg-linho p-8 md:p-10 rounded-[2px]">
                <div className="border-b border-areia pb-6">
                  <p className="editorial-label text-taupe-escuro mb-2">
                    Endereço
                  </p>
                  <p className="font-serif text-2xl text-cacau leading-snug">
                    {address.street}
                  </p>
                  <p className="mt-1 text-base text-taupe-escuro">
                    {address.neighborhood} · {address.city}, {address.state}
                  </p>
                </div>

                <div className="border-b border-areia py-6">
                  <p className="editorial-label text-taupe-escuro mb-2">
                    Horários
                  </p>
                  <p className="text-base text-cacau leading-relaxed">
                    {address.hours}
                  </p>
                </div>

                <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
                  <a
                    href={address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline link-underline-resting inline-flex items-center gap-3 editorial-label text-cacau py-1"
                  >
                    <span>Ver no mapa</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
                  </a>

                  <a
                    href={SITE_CONFIG.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline link-underline-resting inline-flex items-center gap-2 editorial-label text-taupe-escuro py-1"
                  >
                    <span>{SITE_CONFIG.instagramHandle}</span>
                  </a>
                </div>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
