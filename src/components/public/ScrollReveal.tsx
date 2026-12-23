"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  once?: boolean;
  threshold?: number;
}

type RevealEntry = {
  element: HTMLElement;
  delay: number;
  once: boolean;
  setVisible: (v: boolean) => void;
  setHasTriggered: (v: boolean) => void;
};

// Single shared IntersectionObserver for all reveals — avoids N observer overhead.
let observer: IntersectionObserver | null = null;
const registry = new Map<HTMLElement, RevealEntry>();

function getObserver() {
  if (observer) return observer;
  observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const reg = registry.get(entry.target as HTMLElement);
        if (!reg) return;
        if (entry.isIntersecting) {
          reg.setVisible(true);
          reg.setHasTriggered(true);
          if (reg.once) {
            registry.delete(entry.target as HTMLElement);
            observer?.unobserve(entry.target);
          }
        } else if (!reg.once) {
          reg.setVisible(false);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -10% 0px" },
  );
  return observer;
}

export function ScrollReveal({ children, className = "", delay = 0, once = true, threshold = 0.12 }: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  const prefersReduced =
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const register = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    registry.set(el, { element: el, delay, once, setVisible, setHasTriggered });
    getObserver().observe(el);
    return () => {
      registry.delete(el);
      observer?.unobserve(el);
    };
  }, [delay, once]);

  useEffect(register, [register]);

  // If reduced motion, show immediately without animation.
  if (prefersReduced) {
    return (
      <div ref={ref} className={className} style={{ opacity: 1, transform: "none" }}>
        {children}
      </div>
    );
  }

  const style = {
    animationDelay: `${delay}s`,
    opacity: visible ? 1 : 0,
    transform: visible ? "translateY(0)" : "translateY(30px)",
    transition: `opacity 0.6s ease ${delay}s, transform 0.6s ease ${delay}s`,
  };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}
