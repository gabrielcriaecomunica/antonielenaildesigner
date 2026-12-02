"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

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

  const MotionContainer = motion[as];

  return (
    <MotionContainer
      className={className}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : {
            whileInView: "visible",
            viewport: { once: true, amount: 0.2 },
          })}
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

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 16 }}
      {...(immediate
        ? { animate: { opacity: 1, y: 0 } }
        : {
            whileInView: { opacity: 1, y: 0 },
            viewport: { once: true, amount: 0.15 },
          })}
      transition={{
        duration: 0.6,
        delay,
        ease: EDITORIAL_EASE,
      }}
    >
      {children}
    </motion.div>
  );
}

interface RevealImageProps {
  children: React.ReactNode;
  className?: string;
  priority?: boolean;
}

/**
 * Reveal editorial de imagem: máscara (clip-path de baixo para cima)
 * e escala suave de 1.06 para 1 ao entrar na tela.
 * Para imagens `priority` (LCP acima da dobra), mantém visibilidade imediata.
 */
export function RevealImage({
  children,
  className = "",
  priority = false,
}: RevealImageProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced || priority) {
    return <div className={`overflow-hidden ${className}`}>{children}</div>;
  }

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.85, ease: EDITORIAL_EASE }}
    >
      <motion.div
        className="h-full w-full"
        initial={{ scale: 1.06 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.95, ease: EDITORIAL_EASE }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
