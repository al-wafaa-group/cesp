"use client";

import { useEffect, useRef, useState } from "react";

const slides = [
  {
    image: "/images/image-6.jpg",
    tag: "Your Professional Power Saving Partner",
    heading: <>Industrial <em>LED lighting</em> specialists in the UAE</>,
    text: "LED lighting that reduces energy use, improves safety and creates a more productive working environment.",
    actions: [["#quote", "Book a Free Site Survey"], ["#products", "View Products"]],
  },
  {
    className: "slide-explosion",
    image: "/images/Restored%20factory%20storage%20interior.png",
    tag: "LED Explosion Proof Light",
    heading: <>LED <em>Explosion Proof</em> Light</>,
    text: "LED lighting solutions for demanding industrial and hazardous-area applications.",
    actions: [["#products", "Explore Products"], ["#quote", "Get a Quote"]],
  },
  {
    className: "slide-outdoor",
    image: "/projects%20images/West%20Coast%20Cleaning%20%26%20Environmental%20Services%2C%20Dubai.png",
    tag: "LED Outdoor Lighting",
    heading: <>Street and <em>garden lighting</em></>,
    text: "Illuminate roads, parking areas, gardens and pathways with energy-efficient LED lighting.",
    actions: [["#products", "Explore Outdoor Lighting"], ["#gallery", "View Projects"]],
  },
  {
    image: "/images/image-5.jpg",
    tag: "Sports & Stadium Lighting",
    heading: <><em>Sports lighting</em> built for performance</>,
    text: "Bring clear, consistent illumination to sports grounds and recreational facilities.",
    actions: [["#products", "Explore Sports Lighting"], ["#quote", "Discuss Your Project"]],
  },
  {
    image: "/images/Polished%20warehouse%20with%20blue%20pallet%20racks.png",
    tag: "Local Warehouse in the UAE",
    heading: <>LED lighting from our <em>local warehouse</em></>,
    text: "Our warehouse in Sharjah stocks LED lighting solutions for prompt delivery across the UAE.",
    actions: [["#products", "Explore Products"], ["#quote", "Get a Quote"]],
  },
];

export function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const copy = useRef<HTMLDivElement>(null);
  const shown = useRef(0);
  const slide = slides[current];

  // Restarts after every change, including a click on a dot.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setCurrent((current + 1) % slides.length), 6000);
    return () => clearTimeout(timer);
  }, [current]);

  useEffect(() => {
    if (shown.current === current) return;
    shown.current = current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (const el of copy.current?.children ?? [])
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 550, easing: "ease-out" });
  }, [current]);

  return (
    <div className="hero">
      <img className="hero-warranty" src="/images/5-years-warranty-Photoroom.png" alt="5 years warranty" />
      <div className="slides">
        {slides.map((item, i) => (
          <div
            key={item.image}
            className={["slide", item.className, i === current && "on"].filter(Boolean).join(" ")}
            style={{ backgroundImage: `url("${item.image}")` }}
          >
            {item.className === "slide-outdoor" && <div className="garden-view" aria-hidden="true" />}
          </div>
        ))}
      </div>
      <div className="shade" />
      <div className="wrap" ref={copy}>
        <div className="tag">{slide.tag}</div>
        <h1>{slide.heading}</h1>
        <p>{slide.text}</p>
        <div className="actions">
          {slide.actions.map(([href, label], i) => (
            <a key={i} className={i ? "btn ghost" : "btn"} href={href}>
              {label}
            </a>
          ))}
        </div>
      </div>
      <div className="dots">
        {slides.map((item, i) => (
          <button
            key={item.image}
            aria-label={`Slide ${i + 1}`}
            className={i === current ? "on" : undefined}
            onClick={() => setCurrent(i)}
          />
        ))}
      </div>
    </div>
  );
}
