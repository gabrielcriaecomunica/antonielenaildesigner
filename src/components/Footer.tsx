import React from "react";
import Link from "next/link";
import { FullLogo } from "./BrandMark";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/content";

export function Footer() {
  return (
    <footer className="bg-espresso text-branco">
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-12 md:px-16 md:pt-24 md:pb-14">
        <div className="grid grid-cols-1 gap-14 border-b border-branco/15 pb-14 md:grid-cols-12 md:gap-8 md:items-start">
          <div className="md:col-span-5">
            <Link
              href="/"
              aria-label="Antoniele Santos Beauty Studio"
              className="inline-block"
            >
              <FullLogo tone="white" className="w-56 md:w-64 h-auto" />
            </Link>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="editorial-label text-areia/75 mb-5">Navegação</p>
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
            <p className="editorial-label text-areia/75 mb-5">Atendimento</p>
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
