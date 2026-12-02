import React from "react";
import { CoursePillar } from "@/data/content";
import { RevealBlock } from "../MotionPrimitives";

interface PillarCardProps {
  pillar: CoursePillar;
  delay?: number;
}

export function PillarCard({ pillar, delay = 0 }: PillarCardProps) {
  return (
    <RevealBlock delay={delay} className="h-full">
      <article className="editorial-card h-full border border-areia bg-linho flex flex-col justify-between">
        <div>
          <span className="editorial-numeral text-3xl text-taupe block mb-5">
            {pillar.number}
          </span>
          <h3 className="display-h3 text-cacau mb-3">{pillar.title}</h3>
          <p className="text-[17px] leading-[1.65] text-taupe-escuro">
            {pillar.description}
          </p>
        </div>
      </article>
    </RevealBlock>
  );
}
