"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { MonogramAS } from "./BrandMark";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, MenuIcon } from "./Icons";
import { COURSE_CONTENT, SITE_CONFIG, buildWhatsAppUrl } from "@/data/content";

interface HeaderProps {
  variant?: "light" | "dark";
}

const STUDIO_LINKS = [
  { label: "Studio", href: "/" },
  { label: "Serviços", href: "/#servicos" },
  { label: "Sobre", href: "/#sobre" },
  { label: "Curso Manicure Perfeita", href: "/curso" },
  { label: "Contato", href: "/#contato" },
];

const COURSE_LINKS = [
  { label: "O curso", href: "#proposta" },
  { label: "Conteúdo", href: "#conteudo" },
  { label: "Sobre a Antoniele", href: "#sobre" },
  { label: "Dúvidas", href: "#duvidas" },
];

export function Header({ variant = "light" }: HeaderProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isCoursePage = pathname.startsWith("/curso");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY >= 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isDarkAtTop = variant === "dark" && !scrolled && !menuOpen;
  const links = isCoursePage ? COURSE_LINKS : STUDIO_LINKS;
  const ctaHref = isCoursePage
    ? COURSE_CONTENT.checkoutUrl
    : buildWhatsAppUrl(SITE_CONFIG.whatsappStudioMessage);
  const ctaLabel = isCoursePage ? "QUERO ME INSCREVER" : "AGENDAR HORÁRIO";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          scrolled
            ? "bg-porcelana text-cacau border-b border-areia"
            : isDarkAtTop
            ? "bg-transparent text-branco border-b border-transparent"
            : "bg-transparent text-cacau border-b border-transparent"
        }`}
      >
        <div className="site-container flex h-20 items-center justify-between gap-4">
          {/* Esquerda: Monograma oficial + Voltar ao Studio (quando em /curso) */}
          <div className="flex items-center gap-5 shrink-0">
            <Link
              href="/"
              aria-label="Antoniele Santos Beauty Studio"
              className="inline-flex items-center gap-3 py-1 transition-opacity duration-300 hover:opacity-80"
            >
              <MonogramAS
                tone={isDarkAtTop ? "white" : "cacau"}
                className="h-9 w-auto"
              />
              {!isCoursePage ? (
                <span className="hidden sm:block font-serif text-base tracking-[0.01em]">
                  Antoniele Santos
                </span>
              ) : null}
            </Link>

            {isCoursePage ? (
              <Link
                href="/"
                className={`hidden sm:inline-flex items-center gap-2 text-xs tracking-[0.08em] transition-opacity duration-300 hover:opacity-100 ${
                  isDarkAtTop
                    ? "text-areia opacity-85"
                    : "text-taupe-escuro opacity-90"
                }`}
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                <span>Voltar ao Studio</span>
              </Link>
            ) : null}
          </div>

          {/* Centro: Menu contextual */}
          <nav
            aria-label="Navegação principal"
            className="hidden lg:flex items-center gap-5"
          >
            {links.map((item, idx) => {
              const isActive =
                (!isCoursePage && item.href === "/") ||
                (!isCoursePage &&
                  item.href === "/curso" &&
                  pathname.startsWith("/curso"));

              return (
                <React.Fragment key={item.href}>
                  {idx > 0 ? (
                    <span
                      aria-hidden="true"
                      className={`text-xs select-none ${
                        isDarkAtTop ? "text-branco/35" : "text-taupe/60"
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
                        ? "link-underline-active opacity-100"
                        : "opacity-85 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                  </Link>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Direita: Botão CTA + menu mobile */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden sm:inline-flex h-11 items-center gap-3 rounded-[2px] bg-taupe px-5 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro whitespace-nowrap"
            >
              <span>{ctaLabel}</span>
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

      {/* Menu mobile em tela cheia */}
      {menuOpen ? (
        <div
          id="menu-mobile"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-50 flex flex-col justify-between bg-porcelana px-5 py-6 text-cacau"
        >
          <div className="flex items-center justify-between border-b border-areia pb-5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center gap-3"
            >
              <MonogramAS tone="cacau" className="h-9 w-auto" />
              <span className="font-serif text-lg text-cacau">
                Antoniele Santos
              </span>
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

          <nav aria-label="Menu mobile" className="my-auto flex flex-col gap-5 py-6">
            {isCoursePage ? (
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="inline-flex items-center gap-2 editorial-label text-taupe-escuro pb-3 border-b border-areia"
              >
                <ArrowLeftIcon className="h-3.5 w-3.5" />
                <span>Voltar ao Studio</span>
              </Link>
            ) : null}

            {links.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline justify-between border-b border-areia/80 pb-4"
              >
                <span className="font-serif text-[1.85rem] leading-tight text-cacau">
                  {item.label}
                </span>
                <span className="editorial-numeral text-sm text-taupe">
                  0{idx + 1}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-4 border-t border-areia pt-6">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="group flex h-[52px] w-full items-center justify-between rounded-[2px] bg-taupe px-6 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
            >
              <span>{ctaLabel}</span>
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
