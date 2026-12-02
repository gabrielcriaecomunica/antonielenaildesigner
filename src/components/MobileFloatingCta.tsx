"use client";

import React, { useEffect, useState } from "react";
import { WhatsAppIcon } from "./Icons";
import { buildWhatsAppUrl, SITE_CONFIG } from "@/data/content";

interface MobileFloatingCtaProps {
  message?: string;
}

/**
 * Pílula discreta no mobile que aparece apenas depois do hero.
 */
export function MobileFloatingCta({ message }: MobileFloatingCtaProps) {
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

  return (
    <div className="fixed bottom-5 right-5 z-30 md:hidden">
      <a
        href={buildWhatsAppUrl(message ?? SITE_CONFIG.whatsappStudioMessage)}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2.5 rounded-full bg-taupe px-5 py-3 editorial-label text-branco shadow-[0_1px_2px_rgba(58,46,39,0.06)] transition-colors duration-300 hover:bg-taupe-escuro"
      >
        <WhatsAppIcon className="h-4 w-4" />
        <span>Agendar</span>
      </a>
    </div>
  );
}
