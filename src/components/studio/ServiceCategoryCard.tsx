"use client";

import React, { useState } from "react";
import { ServiceCategory, buildCategoryWhatsAppUrl } from "@/data/content";
import { ArrowRightIcon, PlusMinusIcon } from "../Icons";

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  ctaLabel: string;
}

export function ServiceCategoryCard({
  category,
  ctaLabel,
}: ServiceCategoryCardProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = `servico-painel-${category.name
    .toLowerCase()
    .replace(/\s+/g, "-")}`;
  const btnId = `servico-btn-${category.name
    .toLowerCase()
    .replace(/\s+/g, "-")}`;

  return (
    <article
      className={`rounded-[4px] border bg-porcelana transition-colors duration-300 ${
        isOpen ? "border-taupe" : "border-areia hover:border-taupe/70"
      }`}
    >
      <button
        id={btnId}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex w-full items-start justify-between gap-6 p-8 text-left"
      >
        <div>
          <span className="editorial-label text-[11px] text-taupe-escuro block mb-2">
            {category.procedures.length}{" "}
            {category.procedures.length === 1 ? "procedimento" : "procedimentos"}
          </span>
          <h3 className="font-serif text-[1.75rem] font-semibold leading-tight text-cacau mb-2 [font-variation-settings:'opsz'_22]">
            {category.name}
          </h3>
          <p className="text-[17px] leading-[1.65] text-cacau/80">
            {category.tagline}
          </p>
        </div>

        <span
          aria-hidden="true"
          className="mt-1 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[2px] border border-areia text-cacau transition-colors duration-300"
        >
          <PlusMinusIcon open={isOpen} className="h-4 w-4" />
        </span>
      </button>

      {isOpen ? (
        <div
          id={panelId}
          role="region"
          aria-labelledby={btnId}
          className="border-t border-areia px-8 pb-8 pt-2"
        >
          <ul className="divide-y divide-areia">
            {category.procedures.map((proc) => (
              <li key={proc.name} className="py-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <span className="font-serif text-[1.25rem] font-medium text-cacau [font-variation-settings:'opsz'_18]">
                    {proc.name}
                  </span>
                  <span className="editorial-label text-[11px] text-taupe-escuro shrink-0">
                    {proc.duration}
                  </span>
                </div>
                <p className="mt-1.5 text-[15px] leading-relaxed text-cacau/80">
                  {proc.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-areia pt-5">
            <a
              href={buildCategoryWhatsAppUrl(category.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 editorial-label text-cacau transition-colors duration-300 hover:text-taupe-escuro"
            >
              <span>{ctaLabel}</span>
              <ArrowRightIcon className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      ) : null}
    </article>
  );
}
