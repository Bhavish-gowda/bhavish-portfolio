"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle ring-style custom cursor — desktop only.
 * Smoothly follows the pointer with slight lag for a premium feel.
 * Expands when hovering interactive elements.
 * Completely disabled on touch/mobile devices.
 */
export default function CustomCursor() {
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Disable on touch devices or if coarse pointer
    const isTouch =
      "ontouchstart" in window ||
      window.matchMedia("(hover: none) and (pointer: coarse)").matches;
    if (isTouch) return;

    const ring = ringRef.current;
    if (!ring) return;

    // Reveal ring now that we know it's a pointer device
    ring.style.opacity = "1";

    let rafId: number;
    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let isHovering = false;

    const LERP_FACTOR = 0.13;

    const onMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;

      // Detect interactive element
      const target = e.target as Element | null;
      const hovering = !!target?.closest(
        'a, button, [role="button"], input, textarea, select, label, [data-interactive]'
      );

      if (hovering !== isHovering) {
        isHovering = hovering;
        ring.style.width  = hovering ? "44px" : "30px";
        ring.style.height = hovering ? "44px" : "30px";
        ring.style.marginLeft = hovering ? "-22px" : "-15px";
        ring.style.marginTop  = hovering ? "-22px" : "-15px";
        ring.style.borderColor = hovering
          ? "rgba(192, 132, 252, 0.9)"
          : "rgba(139, 92, 246, 0.55)";
        ring.style.backgroundColor = hovering
          ? "rgba(139, 92, 246, 0.08)"
          : "transparent";
      }
    };

    const onMouseLeave = () => {
      ring.style.opacity = "0";
    };

    const onMouseEnter = () => {
      ring.style.opacity = "1";
    };

    const animate = () => {
      currentX += (targetX - currentX) * LERP_FACTOR;
      currentY += (targetY - currentY) * LERP_FACTOR;
      ring.style.left = `${currentX}px`;
      ring.style.top  = `${currentY}px`;
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.documentElement.addEventListener("mouseleave", onMouseLeave);
    document.documentElement.addEventListener("mouseenter", onMouseEnter);
    rafId = requestAnimationFrame(animate);

    // Hide native cursor on desktop
    document.body.style.cursor = "none";
    const styleEl = document.createElement("style");
    styleEl.innerHTML = `@media (hover: hover) { *, *::before, *::after { cursor: none !important; } }`;
    document.head.appendChild(styleEl);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", onMouseMove);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
      document.documentElement.removeEventListener("mouseenter", onMouseEnter);
      document.body.style.cursor = "";
      styleEl.remove();
    };
  }, []);

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className="fixed pointer-events-none z-[9999] rounded-full border-2 hidden md:block"
      style={{
        width: "30px",
        height: "30px",
        marginLeft: "-15px",
        marginTop: "-15px",
        top: 0,
        left: 0,
        opacity: 0,
        borderColor: "rgba(139, 92, 246, 0.55)",
        backgroundColor: "transparent",
        backdropFilter: "none",
        transition:
          "width 0.2s ease, height 0.2s ease, border-color 0.2s ease, margin 0.2s ease, background-color 0.2s ease, opacity 0.3s ease",
        willChange: "left, top",
      }}
    />
  );
}
