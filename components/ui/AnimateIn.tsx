"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface AnimateInProps {
  children: ReactNode;
  className?: string;
  variant?: "fade-up" | "scale" | "fade";
  delay?: 0 | 1 | 2 | 3 | 4 | 5;
  threshold?: number;
}

const VARIANT_CLASS: Record<string, string> = {
  "fade-up": "anim",
  scale:     "anim-scale",
  fade:      "anim-fade",
};

const DELAY_CLASS: Record<number, string> = {
  0: "",
  1: "anim-delay-1",
  2: "anim-delay-2",
  3: "anim-delay-3",
  4: "anim-delay-4",
  5: "anim-delay-5",
};

export function AnimateIn({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  threshold = 0.12,
}: AnimateInProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("in-view");
          observer.unobserve(el);
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  const cls = [VARIANT_CLASS[variant], DELAY_CLASS[delay] ?? "", className]
    .filter(Boolean).join(" ");

  return <div ref={ref} className={cls}>{children}</div>;
}

/**
 * AnimateGroup — staggers each direct child with 80ms offset.
 * Ideal for card grids and lists.
 */
export function AnimateGroup({
  children,
  className = "",
  childClassName = "",
  variant = "scale",
  threshold = 0.08,
}: {
  children: ReactNode;
  className?: string;
  childClassName?: string;
  variant?: "fade-up" | "scale" | "fade";
  threshold?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    const kids = Array.from(container.children) as HTMLElement[];
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          kids.forEach((child, i) => {
            setTimeout(() => child.classList.add("in-view"), i * 80);
          });
          observer.unobserve(container);
        }
      },
      { threshold }
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [threshold]);

  const variantCls = VARIANT_CLASS[variant];
  const childArr = Array.isArray(children) ? children : [children];

  return (
    <div ref={ref} className={className}>
      {childArr.map((child, i) => (
        <div key={i} className={[variantCls, childClassName].filter(Boolean).join(" ")}>
          {child}
        </div>
      ))}
    </div>
  );
}
