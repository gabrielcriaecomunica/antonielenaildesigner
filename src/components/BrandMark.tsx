import React from "react";
import Image from "next/image";

interface BrandToneProps {
  tone?: "cacau" | "white";
  className?: string;
}

/**
 * Monograma oficial "AS" extraído diretamente da marca enviada.
 */
export function MonogramAS({
  tone = "cacau",
  className = "h-10 w-auto",
}: BrandToneProps) {
  const src =
    tone === "white"
      ? "/brand/monogram-as-white.png"
      : "/brand/monogram-as-cacau.png";

  return (
    <Image
      src={src}
      alt="Monograma AS — Antoniele Santos"
      width={254}
      height={276}
      priority
      className={`${className} object-contain`}
    />
  );
}

/**
 * Assinatura caligráfica oficial "Beauty Studio" extraída do logotipo original.
 */
export function BeautyStudioScript({
  className = "h-7 w-auto",
}: {
  className?: string;
}) {
  return (
    <Image
      src="/brand/script-beauty-studio-taupe.png"
      alt="Beauty Studio"
      width={262}
      height={73}
      className={`${className} object-contain`}
    />
  );
}

/**
 * Logotipo completo oficial (Monograma AS + Antoniele Santos + Beauty Studio).
 */
export function FullLogo({
  tone = "white",
  className = "w-52 h-auto",
}: BrandToneProps) {
  const src =
    tone === "white"
      ? "/brand/logo-full-white.png"
      : "/brand/logo-full-cacau.png";

  return (
    <Image
      src={src}
      alt="Antoniele Santos Beauty Studio"
      width={697}
      height={464}
      className={`${className} object-contain`}
    />
  );
}
