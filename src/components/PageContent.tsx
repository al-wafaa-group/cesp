"use client";

import { useEffect, useRef } from "react";

// Renders the supplied page markup (our own content from src/data) and wires up
// its product tabs and quote form.
export function PageContent({ html }: { html: string }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const controller = new AbortController();
    const { signal } = controller;

    el.querySelectorAll(".pd-tablist").forEach((list) => {
      const tabs = [...list.querySelectorAll<HTMLButtonElement>("[role=tab]")];
      const select = (tab: HTMLButtonElement, focus: boolean) => {
        for (const t of tabs) {
          const active = t === tab;
          t.setAttribute("aria-selected", String(active));
          t.tabIndex = active ? 0 : -1;
          const panel = el.querySelector<HTMLElement>(`#${t.getAttribute("aria-controls")}`);
          if (panel) panel.hidden = !active;
        }
        if (focus) tab.focus();
      };
      tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => select(tab, false), { signal });
        tab.addEventListener(
          "keydown",
          (event) => {
            const next = {
              ArrowRight: (i + 1) % tabs.length,
              ArrowLeft: (i - 1 + tabs.length) % tabs.length,
              Home: 0,
              End: tabs.length - 1,
            }[event.key];
            if (next === undefined) return;
            event.preventDefault();
            select(tabs[next], true);
          },
          { signal },
        );
      });
    });

    const form = el.querySelector<HTMLFormElement>("#quote-form");
    form?.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        const data = new FormData(form);
        const message = [
          "Lighting enquiry",
          `Name: ${data.get("name")}`,
          `Company: ${data.get("company")}`,
          `Phone: ${data.get("phone")}`,
          `Email: ${data.get("email")}`,
          `Product/service: ${data.get("interest")}`,
          `Requirements: ${data.get("message")}`,
        ].join("\n");
        window.location.href = `https://wa.me/971525105986?text=${encodeURIComponent(message)}`;
      },
      { signal },
    );

    return () => controller.abort();
  }, [html]);

  return <div ref={root} dangerouslySetInnerHTML={{ __html: html }} />;
}
