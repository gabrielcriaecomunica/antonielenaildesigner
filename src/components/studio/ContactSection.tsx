import React from "react";
import { SITE_CONFIG, STUDIO_CONTENT, buildWhatsAppUrl } from "@/data/content";
import { SectionHeader } from "../SectionHeader";
import { CTAButton } from "../CTAButton";
import { RevealBlock } from "../MotionPrimitives";
import { ArrowRightIcon } from "../Icons";

export function ContactSection() {
  const { contact } = STUDIO_CONTENT;
  const { address } = SITE_CONFIG;

  return (
    <section id="contato" className="bg-porcelana section-spacing scroll-mt-20">
      <div className="site-container">
        <SectionHeader
          eyebrow={contact.eyebrow}
          titlePrefix={contact.titlePrefix}
          titleItalic={contact.titleItalic}
          titleSuffix={contact.titleSuffix}
          supporting={contact.supporting}
          className="mb-14"
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Esquerda: endereço, horários, WhatsApp, Instagram e botão */}
          <RevealBlock className="lg:col-span-6 flex flex-col justify-between editorial-card border border-areia bg-linho">
            <dl className="divide-y divide-areia">
              <div className="pb-6">
                <dt className="editorial-label text-taupe-escuro mb-2">
                  Endereço
                </dt>
                <dd className="font-serif text-2xl text-cacau">
                  {address.street}
                </dd>
                <dd className="mt-1 text-[17px] text-taupe-escuro">
                  {address.neighborhood} · {address.city}, {address.state}
                </dd>
              </div>

              <div className="py-6">
                <dt className="editorial-label text-taupe-escuro mb-2">
                  Horários de atendimento
                </dt>
                <dd className="text-[17px] text-cacau">{address.hours}</dd>
              </div>

              <div className="py-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <dt className="editorial-label text-taupe-escuro mb-1">
                    WhatsApp
                  </dt>
                  <dd>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-[17px] text-cacau"
                    >
                      {SITE_CONFIG.whatsappDisplay}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="editorial-label text-taupe-escuro mb-1">
                    Instagram
                  </dt>
                  <dd>
                    <a
                      href={SITE_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline text-[17px] text-cacau"
                    >
                      {SITE_CONFIG.instagramHandle}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-4">
              <CTAButton
                href={buildWhatsAppUrl()}
                external
                variant="primary"
                className="w-full sm:w-auto"
              >
                {contact.cta}
              </CTAButton>
            </div>
          </RevealBlock>

          {/* Direita: mapa em estilo dessaturado neutro */}
          <RevealBlock delay={0.08} className="lg:col-span-6">
            <div className="flex h-full min-h-[340px] flex-col justify-between rounded-[4px] border border-areia bg-linho p-8">
              <div className="relative flex-1 min-h-[240px] overflow-hidden rounded-[4px] border border-areia bg-porcelana">
                <svg
                  viewBox="0 0 480 280"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-full w-full"
                  aria-hidden="true"
                >
                  <path
                    d="M0 70H480M0 145H480M0 218H480M110 0V280M240 0V280M368 0V280"
                    stroke="#D9CBBE"
                    strokeWidth="1"
                  />
                  <path
                    d="M110 70L240 145L368 70"
                    stroke="#EDE5DD"
                    strokeWidth="2"
                  />
                  <circle
                    cx="240"
                    cy="145"
                    r="22"
                    stroke="#937A69"
                    strokeWidth="1"
                  />
                  <circle cx="240" cy="145" r="5" fill="#937A69" />
                </svg>
                <span className="absolute bottom-4 left-4 rounded-[2px] border border-areia bg-porcelana px-3 py-1 editorial-label text-[10px] text-cacau">
                  {address.neighborhood} · {address.city}
                </span>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                <span className="text-sm text-taupe-escuro">
                  {address.street}
                </span>
                <a
                  href={address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline link-underline-active inline-flex items-center gap-2 editorial-label text-cacau py-1 shrink-0"
                >
                  <span>Abrir mapa</span>
                  <ArrowRightIcon className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </RevealBlock>
        </div>
      </div>
    </section>
  );
}
