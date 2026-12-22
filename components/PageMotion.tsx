"use client";

import { useEffect } from "react";

const targets = [
  ".reveal .label",
  ".reveal h2",
  ".reveal .copy",
  ".reveal .btn",
  "#kerja-sama p:not(.label)",
  "#supply-chain li",
  "#cara-pemesanan li",
  "main article",
].join(", ");

export default function PageMotion() {
  useEffect(() => {
    const header = document.querySelector("header");
    const hero = document.querySelector<HTMLElement>(".hero > .relative");
    const about = document.querySelector<HTMLElement>("#tentang .photo");
    const desktop = matchMedia(
      "(min-width: 961px) and (prefers-reduced-motion: no-preference)",
    );
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = document.querySelectorAll<HTMLElement>(targets);
    let frame = 0;

    function paint() {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      const bounds = desktop.matches
        ? about?.parentElement?.getBoundingClientRect()
        : null;
      header?.toggleAttribute("data-scrolled", y > 4);
      if (!desktop.matches) return;
      if (hero) {
        const progress = Math.min(1, y / 640);
        hero.style.setProperty("--drift", progress * 44 + "px");
        hero.style.setProperty("--zoom", String(1 + progress * 0.03));
      }
      if (about && bounds) {
        const progress =
          (innerHeight - bounds.top) / (innerHeight + bounds.height);
        about.style.setProperty(
          "--drift",
          (Math.max(0, Math.min(1, progress)) - 0.5) * 40 + "px",
        );
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint);
    }

    // Stagger only siblings entering together, so later rows never wait for earlier rows.
    const observer = new IntersectionObserver((entries) => {
      const counts = new Map<Element | null, number>();
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target as HTMLElement;
        observer.unobserve(el);
        const index = counts.get(el.parentElement) ?? 0;
        counts.set(el.parentElement, index + 1);
        el.style.setProperty("--delay", index * 100 + "ms");
        el.classList.replace("motion-pending", "motion-enter");
      }
    });

    function finish() {
      observer.disconnect();
      elements.forEach((el) => {
        el.classList.remove("motion-pending", "motion-enter");
        el.style.removeProperty("--delay");
      });
    }
    if (!reduced.matches) {
      elements.forEach((el) => {
        el.classList.add("motion-pending");
        observer.observe(el);
      });
    }
    paint();
    reduced.addEventListener("change", finish);
    desktop.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      finish();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", finish);
      desktop.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return null;
}
