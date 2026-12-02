"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MonogramAS } from "./BrandMark";
import { CloseIcon, MenuIcon, ArrowRightIcon } from "./Icons";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/content";

interface HeaderProps {
  variant?: "light" | "dark";
}

const NAV_ITEMS = [
  { label: "Studio", href: "/", isTab: true },
  { label: "Serviços", href: "/#servicos", isTab: false },
  { label: "Galeria", href: "/#galeria", isTab: false },
  { label: "Curso Manicure Perfeita", href: "/curso", isTab: true },
  { label: "Contato", href: "/#contato", isTab: false },
];

export function Header({ variant = "light" }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY >= 24);

      if (menuOpen) {
        setHidden(false);
        return;
      }

      if (currentY > 110 && currentY > lastScrollY.current + 6) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 6 || currentY <= 40) {
        setHidden(false);
      }

      lastScrollY.current = currentY;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isDarkHeroAtTop = variant === "dark" && !scrolled && !menuOpen;
  const whatsappHref = buildWhatsAppUrl(
    pathname === "/curso"
      ? SITE_CONFIG.whatsappCourseMessage
      : SITE_CONFIG.whatsappStudioMessage
  );

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-porcelana text-cacau border-b border-areia"
            : isDarkHeroAtTop
            ? "bg-transparent text-branco border-b border-transparent"
            : "bg-transparent text-cacau border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 md:px-16">
          <Link
            href="/"
            aria-label="Antoniele Santos Beauty Studio — Página inicial"
            className="inline-flex items-center gap-3 py-1 transition-opacity duration-300 hover:opacity-80"
          >
            <MonogramAS className="h-9 w-auto" />
          </Link>

          {/* Navegação desktop */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-6"
          >
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.isTab &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));

              return (
                <React.Fragment key={item.href}>
                  {idx > 0 ? (
                    <span
                      aria-hidden="true"
                      className={`text-xs select-none ${
                        isDarkHeroAtTop ? "text-branco/35" : "text-taupe/60"
                      }`}
                    >
                      ·
                    </span>
                  ) : null}
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`link-underline py-1 editorial-label transition-opacity duration-300 ${
                      isActive
                        ? "link-underline-resting opacity-100"
                        : "opacity-80 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </React.Fragment>
              );
            })}
          </nav>

          {/* CTA desktop + botão menu mobile */}
          <div className="flex items-center gap-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex items-center gap-3 rounded-[2px] bg-taupe px-5 py-2.5 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
            >
              <span>Agendar</span>
              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="inline-flex lg:hidden items-center justify-center p-2 -mr-2"
            >
              <MenuIcon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Menu mobile em tela cheia sobre --porcelana */}
      {menuOpen ? (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-porcelana px-5 py-6 text-cacau md:px-16"
        >
          <div className="flex items-center justify-between border-b border-areia pb-5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="Antoniele Santos Beauty Studio"
              className="inline-flex items-center"
            >
              <MonogramAS className="h-9 w-auto text-cacau" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex items-center justify-center p-2 -mr-2 text-cacau"
            >
              <CloseIcon className="h-6 w-6" />
            </button>
          </div>

          <nav aria-label="Menu mobile" className="my-auto flex flex-col gap-5 py-8">
            {NAV_ITEMS.map((item, idx) => {
              const isActive =
                item.isTab &&
                (item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href));

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className="group flex items-baseline justify-between border-b border-areia/70 pb-4"
                >
                  <span className="font-serif text-[2rem] leading-tight text-cacau">
                    {item.label}
                  </span>
                  <span className="editorial-numeral text-sm text-taupe">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-4 border-t border-areia pt-6">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="group flex w-full items-center justify-between rounded-[2px] bg-taupe px-6 py-4 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
            >
              <span>Agendar pelo WhatsApp</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <div className="flex items-center justify-between text-xs text-taupe-escuro">
              <span>{SITE_CONFIG.instagramHandle}</span>
              <span>{SITE_CONFIG.whatsappDisplay}</span>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
