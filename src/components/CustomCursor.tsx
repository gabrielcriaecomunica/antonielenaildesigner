"use client";

import React, { useEffect, useState } from "react";

/**
 * Cursor editorial exclusivo para desktop (hover + pointer: fine).
 * Desativado automaticamente em dispositivos touch e `prefers-reduced-motion`.
 */
export function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [isView, setIsView] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === "undefined") return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateAvailability = () => {
      const active = finePointer.matches && !reducedMotion.matches;
      setEnabled(active);
      document.documentElement.classList.toggle("has-custom-cursor", active);
    };

    updateAvailability();
    finePointer.addEventListener("change", updateAvailability);
    reducedMotion.addEventListener("change", updateAvailability);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      finePointer.removeEventListener("change", updateAvailability);
      reducedMotion.removeEventListener("change", updateAvailability);
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event: MouseEvent) => {
      setPos({ x: event.clientX, y: event.clientY });
      setVisible(true);

      const target = event.target as HTMLElement | null;
      const viewTarget = target?.closest("[data-cursor='view']");
      setIsView(Boolean(viewTarget));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  const size = isView ? 56 : 12;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 flex items-center justify-center rounded-full bg-taupe text-branco transition-[width,height,opacity,background-color] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)]"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        opacity: isView ? 0.94 : 0.72,
      }}
    >
      {isView ? (
        <span className="text-[10px] uppercase tracking-[0.2em] text-branco">
          ver
        </span>
      ) : null}
    </div>
  );
}
