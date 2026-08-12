"use client";

import { useState, useEffect, useRef, useCallback } from "react";

// ─── Touch Device Detection ───────────────────────────────────────────────────

/**
 * Returns true if the device has no fine pointer (touch/stylus only).
 * Defaults to false on SSR to avoid hydration mismatches.
 */
export function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(false);
  useEffect(() => {
    setIsTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
  }, []);
  return isTouch;
}

// ─── Reduced Motion ───────────────────────────────────────────────────────────

/**
 * Returns true when the user prefers reduced motion.
 */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return reduced;
}

// ─── Animated Counter ─────────────────────────────────────────────────────────

/**
 * Counts from 0 to `target` when `isInView` becomes true.
 * Uses easeOutCubic for a smooth deceleration effect.
 */
export function useCountUp(
  target: number,
  isInView: boolean,
  duration = 1400
): number {
  const [count, setCount] = useState(0);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (!isInView) return;
    if (reduced) {
      setCount(target);
      return;
    }

    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(tick);
      else setCount(target);
    };

    const raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [isInView, target, duration, reduced]);

  return count;
}

// ─── Card 3D Tilt ─────────────────────────────────────────────────────────────

interface TiltOptions {
  maxTilt?: number;    // degrees
  perspective?: number; // px
  scale?: number;
  transitionMs?: number;
}

/**
 * Attaches mouse-tracking 3D tilt to a DOM element via a ref.
 * Disabled automatically on touch devices.
 */
export function useTilt<T extends HTMLElement = HTMLDivElement>(
  options: TiltOptions = {}
) {
  const {
    maxTilt = 7,
    perspective = 1100,
    scale = 1.02,
    transitionMs = 380,
  } = options;

  const ref = useRef<T>(null);
  const isTouch = useIsTouchDevice();
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch || reduced) return;

    el.style.transition = `transform ${transitionMs}ms cubic-bezier(0.03, 0.98, 0.52, 0.99)`;
    el.style.willChange = "transform";

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      el.style.transform = `perspective(${perspective}px) rotateX(${
        -y * maxTilt
      }deg) rotateY(${x * maxTilt}deg) scale(${scale}) translateY(-4px)`;
    };

    const onLeave = () => {
      el.style.transform = `perspective(${perspective}px) rotateX(0deg) rotateY(0deg) scale(1) translateY(0px)`;
    };

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, [isTouch, reduced, maxTilt, perspective, scale, transitionMs]);

  return ref;
}

// ─── Card Spotlight (radial cursor light) ─────────────────────────────────────

/**
 * Tracks mouse position within a card and exposes it as CSS custom properties
 * `--mouse-x` and `--mouse-y` on the element, used by the `.card-spotlight`
 * CSS class for a radial gradient spotlight effect.
 */
export function useCardSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const isTouch = useIsTouchDevice();

  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch) return;

    const onMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
      el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
    };

    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [isTouch]);

  return ref;
}
