"use client";

import { useEffect, useRef } from "react";

// Progress bar, hero parallax, collage drift and scroll-in reveals.
export function ScrollEffects() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const page = bar.current?.parentElement;
    if (!page) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hero = page.querySelector<HTMLElement>(".slides");
    const collage = [...page.querySelectorAll<HTMLImageElement>(".collage img")];

    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max ? y / max : 0})`;
      if (calm) return;
      if (hero && y < innerHeight) hero.style.transform = `translateY(${y * 0.35}px)`;
      for (const img of collage) {
        const box = img.parentElement!.getBoundingClientRect();
        img.style.translate = `0 ${(box.top + box.height / 2 - innerHeight / 2) * Number(img.dataset.speed)}px`;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let observer: IntersectionObserver | undefined;
    const settle = (event: Event) => {
      const el = event.target as HTMLElement;
      if (el.classList?.contains("in")) el.style.transitionDelay = "0s";
    };
    if (!calm) {
      document.documentElement.classList.add("js");
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            entry.target.classList.add("in");
            observer?.unobserve(entry.target);
          }
        },
        { threshold: 0.15 },
      );
      page
        .querySelectorAll<HTMLElement>("h2:not(#dialog-title), .lead, .chips span, .gallery > div, #quote form")
        .forEach((el) => {
          el.classList.add("rv");
          const index = [...el.parentElement!.children].indexOf(el);
          el.style.transitionDelay = `${(index % 4) * 0.12}s`;
          observer!.observe(el);
        });
      document.addEventListener("transitionend", settle);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("transitionend", settle);
      observer?.disconnect();
      document.documentElement.classList.remove("js");
    };
  }, []);

  return <div className="progress" ref={bar} />;
}
