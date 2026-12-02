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
      className="bg-porcelana py-24 md:py-44 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-16">
        <div className="grid grid-cols-1 gap-14 md:grid-cols-12 md:items-start">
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
              <div className="mt-10">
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

          {/* Ficha de endereço + mapa estilizado minimalista em tons neutros */}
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

                {/* Planta baixa / mapa editorial abstrato em traço 1px */}
                <div className="pt-6">
                  <div
                    aria-hidden="true"
                    className="relative mb-5 h-36 w-full overflow-hidden border border-areia bg-porcelana rounded-[2px]"
                  >
                    <svg
                      viewBox="0 0 400 144"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-full w-full"
                    >
                      <path
                        d="M0 44H400M0 98H400M92 0V144M236 0V144M334 0V144"
                        stroke="#D9CBBE"
                        strokeWidth="1"
                      />
                      <path
                        d="M92 44L236 98"
                        stroke="#EDE5DD"
                        strokeWidth="1"
                      />
                      <circle
                        cx="236"
                        cy="44"
                        r="14"
                        stroke="#937A69"
                        strokeWidth="1"
                      />
                      <circle cx="236" cy="44" r="3.5" fill="#937A69" />
                    </svg>
                    <span className="absolute bottom-3 left-3 editorial-label text-[10px] text-taupe-escuro bg-porcelana px-2 py-0.5 border border-areia">
                      {address.neighborhood}
                    </span>
                  </div>

                  <a
                    href={address.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline link-underline-resting inline-flex items-center gap-3 editorial-label text-cacau py-1"
                  >
                    <span>Abrir localização no mapa</span>
                    <ArrowRightIcon className="h-3.5 w-3.5" />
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
