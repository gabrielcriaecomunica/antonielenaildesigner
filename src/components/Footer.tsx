import React from "react";
import Link from "next/link";
import { FullLogo } from "./BrandMark";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/content";

export function Footer() {
  return (
    <footer className="bg-espresso text-branco">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 md:px-16 md:pt-28 md:pb-16">
        <div className="grid grid-cols-1 gap-14 border-b border-branco/15 pb-16 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <FullLogo align="left" className="text-branco" />
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="editorial-label text-areia/75 mb-5">Páginas</p>
            <ul className="flex flex-col gap-3 text-base">
              <li>
                <Link
                  href="/"
                  className="link-underline text-branco/90 hover:text-branco"
                >
                  Studio
                </Link>
              </li>
              <li>
                <Link
                  href="/#servicos"
                  className="link-underline text-branco/90 hover:text-branco"
                >
                  Serviços
                </Link>
              </li>
              <li>
                <Link
                  href="/#galeria"
                  className="link-underline text-branco/90 hover:text-branco"
                >
                  Galeria
                </Link>
              </li>
              <li>
                <Link
                  href="/curso"
                  className="link-underline text-branco/90 hover:text-branco"
                >
                  Curso Manicure Perfeita
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="editorial-label text-areia/75 mb-5">Contato</p>
            <ul className="flex flex-col gap-3 text-base">
              <li>
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-branco/90 hover:text-branco"
                >
                  Instagram {SITE_CONFIG.instagramHandle}
                </a>
              </li>
              <li>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline text-branco/90 hover:text-branco"
                >
                  WhatsApp {SITE_CONFIG.whatsappDisplay}
                </a>
              </li>
              <li className="pt-2 text-sm text-areia/75 leading-relaxed">
                {SITE_CONFIG.address.street}
                <br />
                {SITE_CONFIG.address.neighborhood}, {SITE_CONFIG.address.city} —{" "}
                {SITE_CONFIG.address.state}
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-8 text-xs tracking-[0.12em] uppercase text-areia/70 md:flex-row md:items-center md:justify-between">
          <p>© {SITE_CONFIG.brandName}</p>
          <p>Atendimento com hora marcada</p>
        </div>
      </div>
    </footer>
  );
}
