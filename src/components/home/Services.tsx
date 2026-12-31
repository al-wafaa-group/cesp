"use client";

import { useState } from "react";
import { setInterest } from "./interest";

const services = [
  {
    name: "Lighting design",
    image: "/images/image-9.webp",
    text: "Plan lighting layouts tailored to your space, application and project requirements.",
    icon: (
      <>
        <circle cx="16" cy="12" r="7" />
        <path d="M12 19v4h8v-4M13 27h6M16 1v3M4 12h3M25 12h3M7 3l3 3M25 3l-3 3" />
      </>
    ),
  },
  {
    name: "New construction lighting",
    image: "/images/image-10.webp",
    text: "Explore suitable LED lighting selections for new buildings and infrastructure developments.",
    icon: <path d="M4 28V10h10V4h14v24H4ZM8 14h2m-2 5h2m8-10h5m-5 5h5m-5 5h5" />,
  },
  {
    name: "Lighting retrofit",
    image: "/images/image-11.webp",
    text: "Review existing lighting systems and identify opportunities to upgrade to LED solutions.",
    icon: <path d="M25 10a11 11 0 0 0-20 6M7 22a11 11 0 0 0 20-6M25 4v7h-7M7 28v-7h7" />,
  },
];

export function Services() {
  const [active, setActive] = useState<number | null>(null);

  const follow = (event: React.PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--photo-x", `${((event.clientX - box.left) / box.width - 0.5) * 26}px`);
    event.currentTarget.style.setProperty("--photo-y", `${((event.clientY - box.top) / box.height - 0.5) * 18}px`);
  };
  const rest = (event: React.PointerEvent<HTMLButtonElement>) => {
    event.currentTarget.style.setProperty("--photo-x", "0px");
    event.currentTarget.style.setProperty("--photo-y", "0px");
  };

  return (
    <div className="service-motion-list">
      {services.map((service, i) => (
        <article
          key={service.name}
          className={active === i ? "motion-service active" : "motion-service"}
          style={{ "--service-delay": `${i * 95}ms` } as React.CSSProperties}
        >
          <button
            type="button"
            className="motion-service-trigger"
            aria-expanded={active === i}
            aria-controls={`service-panel-${i}`}
            onClick={() => setActive(active === i ? null : i)}
            onPointerMove={follow}
            onPointerLeave={rest}
          >
            <span className="motion-service-title">
              <span className="motion-service-icon">
                <svg viewBox="0 0 32 32" aria-hidden="true">{service.icon}</svg>
              </span>
              <span>{service.name}</span>
            </span>
            <span className="motion-service-image">
              <img src={service.image} alt="" loading="lazy" />
            </span>
            <span className="motion-service-desc">{service.text}</span>
            <span className="motion-service-plus" aria-hidden="true" />
          </button>
          <div className="motion-service-panel" id={`service-panel-${i}`} hidden={active !== i}>
            <a className="btn navy service-enquiry" href="#quote" onClick={() => setInterest(service.name)}>
              Discuss {service.name.toLowerCase()}
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
