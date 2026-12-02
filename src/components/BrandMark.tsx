import React from "react";

interface BrandMarkProps {
  className?: string;
}

/**
 * Monograma "AS" em serifa de alto contraste fiel à identidade visual do studio.
 * Herda cor via `currentColor`.
 */
export function MonogramAS({ className = "h-10 w-auto" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 132 146"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Letra A — perna esquerda fina, haste direita espessa, barra transversal fina e serifas planas */}
      <path
        fill="currentColor"
        d="M46.2 6H43.4L14.8 83.2C13.6 86.4 11.4 87.8 7 88V90H27.4V88C21.5 87.8 18.6 86.2 20.1 81.8L27.5 61.6H53.8L61.7 82.8C63.1 86.5 60.8 87.8 54.6 88V90H81.4V88C76.2 87.8 74.1 86.2 72.5 82L46.2 6ZM28.4 59L40.4 25.8L52.8 59H28.4Z"
      />
      {/* Letra S — deslocada à direita e abaixo da base do A */}
      <path
        fill="currentColor"
        d="M99.8 53.5C90.2 53.5 81.4 56.3 76.2 60.5V74.8H78.4C80.5 62.6 88.2 56.2 98.4 56.2C109.2 56.2 115.6 62.1 115.6 70.6C115.6 79.4 109.4 84.1 95.8 89.2C81.2 94.7 73.2 100.7 73.2 113.8C73.2 128.4 85.4 138.6 102.2 138.6C112.9 138.6 121.6 135 126.4 130.6V113.8H124.2C121.6 127.6 113.1 135.7 101.6 135.7C89.5 135.7 82.1 128.9 82.1 118.4C82.1 108.4 89.1 103.3 102.9 98.2C118.3 92.5 125.4 86.1 125.4 73.6C125.4 61.4 114.6 53.5 99.8 53.5Z"
      />
    </svg>
  );
}

/**
 * Caligrafia vetorial "Beauty Studio" — aparece apenas como arte do logo,
 * nunca como fonte tipográfica digitada.
 */
export function BeautyStudioScript({
  className = "h-7 w-auto",
}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 260 54"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.85"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* B */}
        <path d="M18 41C19 29 22 15 24 8C24.5 6.4 22 6 19 8.5C15 11.8 14 14 15.5 14.5" />
        <path d="M19.5 16C25.5 10.5 34.5 8.5 36.5 13.5C38 17.5 31 22.5 23.5 24.5C32 23.8 39 27.5 37.2 34C35.2 41 24 44.5 15.5 41.2" />
        {/* e */}
        <path d="M40.5 34.5C45.5 33.5 49.5 30 49.5 27.2C49.5 25 46.8 24.5 44.2 26.8C41.2 29.5 40.5 35.5 44.2 38C47.5 40.2 52 38.2 54.5 34.5" />
        {/* a */}
        <path d="M66.2 27.5C64.2 25.2 60 25.5 57.5 29.2C54.8 33.2 55.2 38.2 58.6 39C61.8 39.6 65.4 35.8 66.8 29.5C65.6 34.8 66.2 38.8 68.8 38.8C71 38.8 73.2 36.2 74.6 33.2" />
        {/* u */}
        <path d="M75.5 27.5C74.2 32.8 73.8 37.8 76.6 38.8C79.4 39.6 83 34.5 84.8 27.5C83.5 33.5 83.6 38.5 86.2 38.8C88.5 39 90.8 35.8 92.4 32.2" />
        {/* t */}
        <path d="M97.8 12.5C95.4 21.5 92.8 33.5 94.8 37.8C96.2 40.2 99.6 38.8 102.2 34.5" />
        <path d="M90.5 23.8C94.2 22.8 99.5 22 103.5 22" />
        {/* y */}
        <path d="M104.5 27.5C103.4 32.2 103.5 37.5 106.2 38.5C109 39.5 113.2 34.2 115.2 27.2C113.4 34.8 111.5 43.2 108.5 47.6C106.4 50.5 103.2 50.8 102.2 48.2C101.4 46 104.5 42.2 111.5 37.8" />

        {/* S */}
        <path d="M148.5 13.8C147.8 9.2 142.2 8.2 138.2 11.8C134 15.6 135 20.8 140.5 25.5C145.6 29.8 148.5 34.2 145.8 39.2C142.8 44.6 134 45.2 130.5 39.8C129 37.4 130.2 34.5 132.5 33.5" />
        {/* t */}
        <path d="M157.5 13C155.2 21.8 152.6 33.5 154.6 37.8C156 40.2 159.4 38.6 162 34.5" />
        <path d="M150.5 23.8C154.2 22.8 159.2 22 163.2 22" />
        {/* u */}
        <path d="M164.5 27.5C163.2 32.8 162.8 37.8 165.6 38.8C168.4 39.6 172 34.5 173.8 27.5C172.5 33.5 172.6 38.5 175.2 38.8C177.5 39 179.8 35.8 181.4 32.2" />
        {/* d */}
        <path d="M192.2 27.5C190.2 25.2 186 25.5 183.5 29.2C180.8 33.2 181.2 38.2 184.6 39C187.8 39.6 191.8 35.2 193.5 28.2C195.4 20.5 197.6 12.2 199 8.5C196.8 16.5 193.2 31.8 193.5 37.2C193.8 39.4 196.4 38.8 199.2 34.2" />
        {/* i */}
        <path d="M203.8 27.5C202.5 32.8 201.8 37.8 204.2 38.8C206.4 39.5 208.8 36.8 210.6 33.5" />
        <circle cx="205.5" cy="19.5" r="0.8" fill="currentColor" stroke="none" />
        {/* o */}
        <path d="M222.5 26.8C219 25.5 214.2 28.5 213.2 33.4C212.2 38 215.4 40 219.2 38.8C222.8 37.6 225.2 32.8 224.2 28.8C223.5 26.8 225.8 29.5 229.5 28.2" />
      </g>
    </svg>
  );
}

interface FullLogoProps {
  className?: string;
  align?: "center" | "left";
}

/**
 * Logo completo: Monograma AS + "Antoniele Santos" + script "Beauty Studio".
 * Utiliza `currentColor` para adaptação em fundos claros ou escuros.
 */
export function FullLogo({
  className = "",
  align = "center",
}: FullLogoProps) {
  return (
    <div
      className={`inline-flex flex-col ${
        align === "center" ? "items-center text-center" : "items-start text-left"
      } ${className}`}
    >
      <MonogramAS className="h-14 w-auto mb-3" />
      <span className="font-serif text-[1.45rem] md:text-[1.65rem] leading-none tracking-[0.02em] font-normal">
        Antoniele Santos
      </span>
      <BeautyStudioScript className="h-7 w-auto mt-1 opacity-95" />
    </div>
  );
}
