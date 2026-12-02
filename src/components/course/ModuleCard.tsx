import React from "react";
import Image from "next/image";
import { CourseModuleItem } from "@/data/content";

interface ModuleCardProps {
  item: CourseModuleItem;
  className?: string;
}

export function ModuleCard({ item, className = "" }: ModuleCardProps) {
  return (
    <article
      className={`editorial-card flex flex-col justify-between border border-areia bg-porcelana ${className}`}
    >
      <div>
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[4px] border border-areia bg-linho mb-6">
          <Image
            src={item.image}
            alt={item.imageAlt}
            fill
            sizes="(max-width: 767px) 78vw, 30vw"
            className="object-cover saturate-[0.9]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 photo-grain"
          />
          {/* Leve escurecimento na base para leitura do número */}
          <div className="absolute inset-x-0 bottom-0 bg-espresso/65 px-5 py-4">
            <span className="font-serif text-5xl leading-none text-branco">
              {item.number}
            </span>
          </div>
        </div>

        <p className="editorial-label text-[11px] text-taupe-escuro mb-2">
          {item.label}
        </p>
        <h3 className="display-h3 text-cacau mb-3">{item.title}</h3>
        <p className="text-[17px] leading-[1.65] text-taupe-escuro">
          {item.description}
        </p>
      </div>
    </article>
  );
}
