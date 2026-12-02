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

const TABS = [
  {
    label: "Studio",
    sublabel: "Serviços e atendimento",
    href: "/",
    match: (path: string) => path === "/",
  },
  {
    label: "Curso Manicure Perfeita",
    sublabel: "Formação e módulos",
    href: "/curso",
    match: (path: string) => path.startsWith("/curso"),
  },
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

      if (currentY > 120 && currentY > lastScrollY.current + 8) {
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
  const isCoursePage = pathname.startsWith("/curso");
  const ctaHref = isCoursePage
    ? "/curso#investimento"
    : buildWhatsAppUrl(SITE_CONFIG.whatsappStudioMessage);
  const ctaLabel = isCoursePage ? "Inscrever-se" : "Agendar";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        } ${
          scrolled
            ? "bg-porcelana text-cacau border-b border-areia"
            : isDarkAtTop
            ? "bg-transparent text-branco border-b border-branco/10"
            : "bg-porcelana/95 text-cacau border-b border-areia/70"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-16">
          {/* Marca oficial à esquerda */}
          <Link
            href="/"
            aria-label="Antoniele Santos Beauty Studio — Página inicial"
            className="inline-flex items-center gap-3.5 py-1 transition-opacity duration-300 hover:opacity-80 shrink-0"
          >
            <MonogramAS
              tone={isDarkAtTop ? "white" : "cacau"}
              className="h-9 w-auto"
            />
            <span className="hidden sm:flex flex-col leading-none">
              <span className="font-serif text-[1.05rem] tracking-[0.01em]">
                Antoniele Santos
              </span>
              <span
                className={`mt-1 text-[10px] uppercase tracking-[0.2em] ${
                  isDarkAtTop ? "text-areia/80" : "text-taupe-escuro"
                }`}
              >
                Beauty Studio
              </span>
            </span>
          </Link>

          {/* Navegação principal em 2 abas claras */}
          <nav
            aria-label="Abas principais"
            className={`hidden md:inline-flex items-center rounded-[2px] border p-1 ${
              isDarkAtTop
                ? "border-branco/20 bg-espresso/60"
                : "border-areia bg-linho/70"
            }`}
          >
            {TABS.map((tab) => {
              const active = tab.match(pathname);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  aria-current={active ? "page" : undefined}
                  className={`px-5 py-2 rounded-[2px] editorial-label transition-colors duration-300 ${
                    active
                      ? isDarkAtTop
                        ? "bg-taupe text-branco"
                        : "bg-cacau text-branco"
                      : isDarkAtTop
                      ? "text-areia hover:text-branco"
                      : "text-taupe-escuro hover:text-cacau"
                  }`}
                >
                  {tab.label}
                </Link>
              );
            })}
          </nav>

          {/* CTA à direita + menu mobile */}
          <div className="flex items-center gap-3 shrink-0">
            {isCoursePage ? (
              <Link
                href={ctaHref}
                className="group hidden sm:inline-flex items-center gap-3 rounded-[2px] bg-taupe px-5 py-2.5 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
              >
                <span>{ctaLabel}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            ) : (
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group hidden sm:inline-flex items-center gap-3 rounded-[2px] bg-taupe px-5 py-2.5 editorial-label text-branco transition-colors duration-300 hover:bg-taupe-escuro"
              >
                <span>{ctaLabel}</span>
                <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            )}

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              aria-controls="menu-mobile"
              className="inline-flex md:hidden items-center justify-center p-2 -mr-2"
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
          className="fixed inset-0 z-50 flex flex-col justify-between bg-porcelana px-5 py-6 text-cacau md:hidden"
        >
          <div className="flex items-center justify-between border-b border-areia pb-5">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              aria-label="Antoniele Santos Beauty Studio"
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

          <nav aria-label="Menu mobile" className="my-auto flex flex-col gap-6 py-8">
            {TABS.map((tab, idx) => {
              const active = tab.match(pathname);
              return (
                <Link
                  key={tab.href}
                  href={tab.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className="group flex items-baseline justify-between border-b border-areia pb-5"
                >
                  <div>
                    <span className="font-serif text-[2rem] leading-tight text-cacau block">
                      {tab.label}
                    </span>
                    <span className="editorial-label text-taupe-escuro mt-1 block">
                      {tab.sublabel}
                    </span>
                  </div>
                  <span className="editorial-numeral text-base text-taupe">
                    0{idx + 1}
                  </span>
                </Link>
              );
            })}

            <div className="flex flex-col gap-3 pt-2">
              <Link
                href="/#servicos"
                onClick={() => setMenuOpen(false)}
                className="editorial-label text-taupe-escuro py-1"
              >
                Serviços do Studio
              </Link>
              <Link
                href="/#galeria"
                onClick={() => setMenuOpen(false)}
                className="editorial-label text-taupe-escuro py-1"
              >
                Galeria de Trabalhos
              </Link>
              <Link
                href="/curso#modulos"
                onClick={() => setMenuOpen(false)}
                className="editorial-label text-taupe-escuro py-1"
              >
                Módulos do Curso
              </Link>
            </div>
          </nav>

          <div className="flex flex-col gap-4 border-t border-areia pt-6">
            <a
              href={buildWhatsAppUrl()}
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
