import React from "react";
import { ServiceCategory, buildCategoryWhatsAppUrl } from "@/data/content";
import { EditorialImage } from "../EditorialImage";
import { ArrowRightIcon } from "../Icons";

interface ServiceCategoryCardProps {
  category: ServiceCategory;
  ctaLabel: string;
}

export function ServiceCategoryCard({
  category,
  ctaLabel,
}: ServiceCategoryCardProps) {
  return (
    <article className="editorial-card flex flex-col justify-between border border-areia bg-linho">
      <div>
        <EditorialImage
          src={category.image}
          alt={category.imageAlt}
          aspect="4/5"
          sizes="(max-width: 767px) 100vw, 44vw"
          className="mb-8"
        />

        <div className="flex items-baseline gap-4 mb-3">
          <span className="editorial-numeral text-2xl text-taupe shrink-0">
            {category.number}
          </span>
          <h3 className="display-h3 text-cacau">{category.name}</h3>
        </div>

        <p className="text-[17px] leading-[1.65] text-taupe-escuro mb-8">
          {category.tagline}
        </p>

        {/* Lista de procedimentos da categoria */}
        <ul className="border-t border-areia divide-y divide-areia">
          {category.procedures.map((proc) => (
            <li key={proc.name} className="py-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="font-serif text-xl text-cacau">
                  {proc.name}
                </span>
                <div className="flex items-baseline gap-4 text-sm">
                  <span className="editorial-label text-[11px] text-taupe-escuro">
                    {proc.duration}
                  </span>
                  <span className="text-cacau font-medium">{proc.price}</span>
                </div>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-taupe-escuro">
                {proc.description}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-8 pt-6 border-t border-areia">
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
    </article>
  );
}
