"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export const EDITORIAL_EASE = [0.2, 0.7, 0.2, 1] as const;

interface RevealLinesProps {
  lines: React.ReactNode[];
  className?: string;
  lineClassName?: string;
  as?: "div" | "h1" | "h2" | "p";
  delay?: number;
  immediate?: boolean;
}

/**
 * Revela texto linha por linha (nunca por letra): sobe 16px com fade,
 * 600ms, easing cubic-bezier(0.2, 0.7, 0.2, 1), stagger de 60ms, uma única vez.
 */
export function RevealLines({
  lines,
  className = "",
  lineClassName = "",
  as = "div",
  delay = 0,
  immediate = false,
}: RevealLinesProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: "some" });
  const Tag = as;

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={index} className={`block ${lineClassName}`}>
            {line}
          </span>
        ))}
      </Tag>
    );
  }

  const shouldShow = immediate || isInView;
  const MotionContainer = motion[as];

  return (
    <div ref={containerRef}>
      <MotionContainer
        className={className}
        initial="hidden"
        animate={shouldShow ? "visible" : "hidden"}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.06,
              delayChildren: delay,
            },
          },
        }}
      >
        {lines.map((line, index) => (
          <span key={index} className="block overflow-hidden">
            <motion.span
              className={`block ${lineClassName}`}
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: {
                    duration: 0.6,
                    ease: EDITORIAL_EASE,
                  },
                },
              }}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </MotionContainer>
    </div>
  );
}

interface RevealBlockProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  immediate?: boolean;
}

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
        initial={{ opacity: 0, y: 16 }}
        animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
        transition={{
          duration: 0.6,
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
 * Reveal editorial de imagem: observa o contêiner externo não recortado
 * para garantir que o IntersectionObserver dispare corretamente, enquanto
 * aplica máscara (clip-path de baixo para cima) e zoom 1.06 -> 1 no filho.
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
        initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
        animate={
          isInView
            ? { clipPath: "inset(0% 0% 0% 0%)" }
            : { clipPath: "inset(100% 0% 0% 0%)" }
        }
        transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
      >
        <motion.div
          className="relative h-full w-full"
          initial={{ scale: 1.06 }}
          animate={isInView ? { scale: 1 } : { scale: 1.06 }}
          transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
