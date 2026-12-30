"use client";

import { useEffect, useRef } from "react";

export default function AnimatedMetric({ value, suffix = "" }: { value: number; suffix?: string }) {
  const metric = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = metric.current;
    if (!element || !window.IntersectionObserver) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    let frame = 0;
    let start: number | null = null;

    function finish() {
      cancelAnimationFrame(frame);
      if (element) element.textContent = `${value}${suffix}`;
    }

    function animate(time: number) {
      if (start === null) start = time;
      const progress = Math.min(1, (time - start) / 1050);
      const eased = 1 - Math.pow(1 - progress, 3);
      if (element) element.textContent = `${Math.round(value * eased)}${suffix}`;
      if (progress < 1) frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.intersectionRatio >= .4)) {
        observer.disconnect();
        if (!preference.matches) frame = requestAnimationFrame(animate);
      }
    }, { threshold: 0.4 });

    observer.observe(element);
    preference.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", finish);
      finish();
    };
  }, [value, suffix]);

  return (
    <strong className="metric-value">
      <span className="sr-only">{value}{suffix}</span>
      <span ref={metric} aria-hidden="true">{value}{suffix}</span>
    </strong>
  );
}
