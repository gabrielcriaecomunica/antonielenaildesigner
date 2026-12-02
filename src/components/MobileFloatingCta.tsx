"use client";

import React, { useEffect, useState } from "react";
import { ArrowRightIcon, WhatsAppIcon } from "./Icons";
import { COURSE_CONTENT, SITE_CONFIG, buildWhatsAppUrl } from "@/data/content";

interface MobileFloatingCtaProps {
  mode: "studio" | "course";
}

/**
 * Studio (/): botão flutuante de WhatsApp no mobile após o hero.
 * Curso (/curso): barra fixa inferior com QUERO ME INSCREVER após o hero.
 */
export function MobileFloatingCta({ mode }: MobileFloatingCtaProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroThreshold = Math.max(460, window.innerHeight * 0.72);
      setVisible(window.scrollY > heroThreshold);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  if (!visible) return null;

  if (mode === "course") {
    return (
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-branco/15 bg-espresso px-5 py-3 md:hidden">
        <a
          href={COURSE_CONTENT.checkoutUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex h-12 w-full items-center justify-center gap-3 rounded-[2px] bg-taupe editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
        >
          <span>QUERO ME INSCREVER</span>
          <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
        </a>
      </div>
    );
  }

  return (
    <div className="fixed bottom-5 right-5 z-30 md:hidden">
      <a
        href={buildWhatsAppUrl(SITE_CONFIG.whatsappStudioMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex h-12 items-center gap-2.5 rounded-[2px] bg-taupe px-5 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>AGENDAR HORÁRIO</span>
      </a>
    </div>
  );
}
