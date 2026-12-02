import React from "react";
import { RevealBlock } from "./MotionPrimitives";

interface SectionHeaderProps {
  eyebrow: string;
  titlePrefix: string;
  titleItalic?: string;
  titleSuffix?: string;
  supporting?: string;
  tone?: "light" | "dark";
  align?: "left" | "center";
  className?: string;
}

/**
 * Cabeçalho padrão de seção: Etiqueta + Título Bodoni (máx. 1 palavra em itálico) + Apoio.
 */
export function SectionHeader({
  eyebrow,
  titlePrefix,
  titleItalic,
  titleSuffix = "",
  supporting,
  tone = "light",
  align = "left",
  className = "",
}: SectionHeaderProps) {
  const isDark = tone === "dark";
  const isCenter = align === "center";

  return (
    <RevealBlock
      className={`${
        isCenter ? "mx-auto text-center max-w-2xl" : "max-w-2xl"
      } ${className}`}
    >
      <p
        className={`editorial-label mb-4 ${
          isDark ? "text-areia" : "text-taupe-escuro"
        }`}
      >
        {eyebrow}
      </p>
      <h2
        className={`display-h2 ${isDark ? "text-branco" : "text-cacau"}`}
      >
        {titlePrefix}
        {titleItalic ? <em className="italic">{titleItalic}</em> : null}
        {titleSuffix}
      </h2>
      {supporting ? (
        <p
          className={`mt-5 text-[17px] leading-[1.65] ${
            isDark ? "text-areia" : "text-taupe-escuro"
          }`}
        >
          {supporting}
        </p>
      ) : null}
    </RevealBlock>
  );
}
