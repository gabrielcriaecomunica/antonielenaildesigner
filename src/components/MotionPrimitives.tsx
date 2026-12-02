"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE = [0.2, 0.7, 0.2, 1] as const;

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

/**
 * Entrada discreta de seção: fade + deslocamento de 12px em 500ms, uma única vez.
 */
export function RevealBlock({
  children,
  className = "",
  delay = 0,
  immediate = false,
}: RevealBlockProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const shouldShow = immediate || isInView;

  return (
    <div ref={ref} className={className}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{
          duration: 0.5,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface RevealImageProps {
  children: React.ReactNode;
  className?: string;
  priority?: boolean;
}

/**
 * Zoom sutil 1.04 -> 1 ao aparecer na tela (sem ocultar imagem priority do LCP).
 */
export function RevealImage({
  children,
  className = "",
  priority = false,
}: RevealImageProps) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapperRef, { once: true, amount: "some" });

  if (prefersReduced || priority) {
    return (
      <div className={`relative overflow-hidden ${className}`}>{children}</div>
    );
  }

  return (
    <div ref={wrapperRef} className={`relative overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={
          isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.04 }
        }
        transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </div>
  );
}
