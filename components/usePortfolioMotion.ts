"use client";

import { useEffect, useState, type PointerEvent } from "react";

const clamp = (value: number, min = 0, max = 1) =>
  Math.min(max, Math.max(min, value));

export function usePortfolioMotion() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const root = document.documentElement;
    const main = document.getElementById("main");
    if (!main) return;
    const sectionElements = main;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sections = [...main.querySelectorAll<HTMLElement>("section[id]")];
    const revealItems = [
      ...main.querySelectorAll<HTMLElement>(
        ".section-heading, .work-footer, .portrait-placeholder, .about-copy > *, .about-details, .skill-explorer, .play-intro, .play-stage, .timeline article, .highlights > *, .contact-inner > *",
      ),
    ];
    const hero = main.querySelector<HTMLElement>(".hero");
    const timelines = [...main.querySelectorAll<HTMLElement>(".timeline")];
    const transitionElements = [...main.querySelectorAll<HTMLElement>(".about-section, .contact-section")];
    const grid = main.querySelector<HTMLElement>(".work-grid");
    let movingElements = [...main.querySelectorAll<HTMLElement>(".work-item .project-art, .portrait-placeholder, .play-stage")];
    const lastValues = new WeakMap<HTMLElement, Map<string, string>>();
    let frame = 0;
    let current = "home";
    let observer: IntersectionObserver | undefined;

    function update() {
      frame = 0;
      const viewport = window.innerHeight;
      const scrollY = window.scrollY;
      const documentHeight = root.scrollHeight - viewport;
      const sectionTops = sections.map((section) => ({
        id: section.id,
        top: section.getBoundingClientRect().top,
      }));
      const reduced = preference.matches;
      const heroRect = !reduced && hero ? hero.getBoundingClientRect() : null;
      const moving = reduced
        ? []
        : movingElements.map((element) => ({
            element,
            rect: element.getBoundingClientRect(),
          }));
      const transitions = reduced
        ? []
        : transitionElements.map((element) => ({
            element,
            rect: element.getBoundingClientRect(),
          }));
      const timelineRects = reduced ? [] : timelines.map((element) => ({
        element,
        rect: element.getBoundingClientRect(),
      }));

      // Finish reading layout before writing the motion values for this frame.
      setMotionValue(root,
        "--page-progress",
        String(clamp(documentHeight > 0 ? scrollY / documentHeight : 0)),
      );
      let next = "home";
      for (const section of sectionTops) {
        if (section.top <= viewport * 0.36) next = section.id;
      }
      if (documentHeight > 0 && scrollY >= documentHeight - 2) next = "contact";
      if (next !== current) {
        current = next;
        setActiveSection(next);
      }
      root.toggleAttribute("data-scrolled", scrollY > 24);
      if (reduced) return;

      if (hero && heroRect) {
        const progress = clamp(-heroRect.top / Math.max(heroRect.height, 1));
        setMotionValue(hero, "--hero-progress", String(progress));
        setMotionValue(hero, "--hero-depth", `${progress * 32}px`);
      }
      for (const { element, rect } of moving) {
        const distance = clamp(
          (viewport / 2 - rect.top - rect.height / 2) / Math.max(viewport, 1),
          -1,
          1,
        );
        const entry = clamp(
          (viewport - rect.top) /
            Math.min(viewport * 0.6, Math.max(rect.height, 1)),
        );
        setMotionValue(element, "--depth", `${distance * 32}px`);
        setMotionValue(element, "--entry", String(entry));
      }
      for (const { element, rect } of transitions) {
        const entry = clamp((viewport - rect.top) / (viewport * 0.65));
        setMotionValue(element, "--section-entry", String(entry));
      }
      for (const { element, rect } of timelineRects) {
        setMotionValue(element,
          "--timeline-progress",
          String(
            clamp(
              (viewport * 0.65 - rect.top) /
                Math.max(rect.height, 1),
            ),
          ),
        );
      }
    }

    function setMotionValue(element: HTMLElement, property: string, value: string) {
      let values = lastValues.get(element);
      if (!values) {
        values = new Map();
        lastValues.set(element, values);
      }
      if (values.get(property) === value) return;
      values.set(property, value);
      element.style.setProperty(property, value);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    function configure() {
      observer?.disconnect();
      root.toggleAttribute("data-motion", !preference.matches);
      if (preference.matches) {
        for (const card of sectionElements.querySelectorAll<HTMLElement>(
          ".work-item",
        )) {
          card.getAnimations?.().forEach((animation) => animation.cancel());
        }
      }
      revealItems.forEach((item) =>
        item.classList.remove("motion-reveal", "motion-visible"),
      );
      if (!preference.matches && "IntersectionObserver" in window) {
        observer = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("motion-visible");
                observer?.unobserve(entry.target);
              }
            }
          },
          { threshold: 0.08 },
        );
        for (const item of revealItems) {
          if (item.getBoundingClientRect().top > window.innerHeight) {
            item.classList.add("motion-reveal");
            observer.observe(item);
          }
        }
      }
      schedule();
    }

    configure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    preference.addEventListener("change", configure);
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(schedule)
        : undefined;
    resizeObserver?.observe(main);
    const gridObserver = new MutationObserver(() => {
      movingElements = [...main.querySelectorAll<HTMLElement>(".work-item .project-art, .portrait-placeholder, .play-stage")];
      schedule();
    });
    if (grid) gridObserver.observe(grid, { childList: true, attributes: true, attributeFilter: ["data-view"] });
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      preference.removeEventListener("change", configure);
      resizeObserver?.disconnect();
      gridObserver.disconnect();
      observer?.disconnect();
      cancelAnimationFrame(frame);
      revealItems.forEach((item) =>
        item.classList.remove("motion-reveal", "motion-visible"),
      );
      root.removeAttribute("data-motion");
      root.removeAttribute("data-scrolled");
      root.style.removeProperty("--page-progress");
    };
  }, []);

  return activeSection;
}

const pointerFrames = new WeakMap<HTMLElement, { frame: number; x: number; y: number }>();

export function moveSurface(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const surface = event.currentTarget;
  const pending = pointerFrames.get(surface);
  if (pending) {
    pending.x = event.clientX;
    pending.y = event.clientY;
    return;
  }
  const update = { frame: 0, x: event.clientX, y: event.clientY };
  update.frame = requestAnimationFrame(() => {
    pointerFrames.delete(surface);
    if (!surface.isConnected || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = surface.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const x = clamp((update.x - rect.left) / rect.width);
    const y = clamp((update.y - rect.top) / rect.height);
    surface.style.setProperty("--pointer-x", `${x * 100}%`);
    surface.style.setProperty("--pointer-y", `${y * 100}%`);
    surface.style.setProperty("--mx", `${(x - 0.5) * 26}px`);
    surface.style.setProperty("--my", `${(y - 0.5) * 22}px`);
    surface.style.setProperty("--tilt-x", `${(0.5 - y) * 5}deg`);
    surface.style.setProperty("--tilt-y", `${(x - 0.5) * 5}deg`);
  });
  pointerFrames.set(surface, update);
}

export function resetSurface(event: PointerEvent<HTMLElement>) {
  const surface = event.currentTarget;
  const pending = pointerFrames.get(surface);
  if (pending) cancelAnimationFrame(pending.frame);
  pointerFrames.delete(surface);
  for (const property of [
    "--pointer-x",
    "--pointer-y",
    "--mx",
    "--my",
    "--tilt-x",
    "--tilt-y",
  ]) {
    surface.style.removeProperty(property);
  }
}
