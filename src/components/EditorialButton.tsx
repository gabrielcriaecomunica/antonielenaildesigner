import React from "react";
import Link from "next/link";
import { ArrowRightIcon } from "./Icons";

interface EditorialButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: "taupe" | "light" | "outline";
  external?: boolean;
  className?: string;
}

export function EditorialButton({
  href,
  children,
  variant = "taupe",
  external = false,
  className = "",
}: EditorialButtonProps) {
  const variantClasses =
    variant === "light"
      ? "bg-branco text-cacau hover:bg-linho"
      : variant === "outline"
      ? "border border-areia bg-transparent text-cacau hover:border-taupe hover:bg-linho"
      : "bg-taupe text-branco hover:bg-taupe-escuro";

  const baseClasses = `group inline-flex items-center justify-between gap-4 px-7 py-4 rounded-[2px] editorial-label transition-colors duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${variantClasses} ${className}`;

  const content = (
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
        className={baseClasses}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={baseClasses}>
      {content}
    </Link>
  );
}
