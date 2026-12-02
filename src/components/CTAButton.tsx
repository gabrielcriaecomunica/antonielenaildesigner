import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface CTAButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "secondary-light";
  external?: boolean;
  className?: string;
}

/**
 * Botão retangular padrão: raio 2px, altura 52px, caixa alta 12px–13px,
 * seta fina avançando 4px no hover.
 */
export function CTAButton({
  href,
  children,
  variant = "primary",
  external = false,
  className = "",
}: CTAButtonProps) {
  const variantClasses =
    variant === "secondary"
      ? "border border-cacau bg-transparent text-cacau hover:bg-cacau hover:text-branco"
      : variant === "secondary-light"
      ? "border border-branco/60 bg-transparent text-branco hover:bg-branco hover:text-espresso"
      : "bg-taupe text-branco hover:bg-taupe-escuro";

  const classes = `group inline-flex h-[52px] items-center justify-center gap-4 px-7 rounded-[2px] editorial-label transition-colors duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] whitespace-nowrap ${variantClasses} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:translate-x-1" />
    </>
  );

  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={classes}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
