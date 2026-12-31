"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { setInterest } from "./interest";

const products = [
  { slug: "highbay", option: "High Bay Light", name: "LED Highbay Light", type: "Industrial lighting", image: "/images/illustrative-led-highbay-light.webp", desc: "Lighting for high-ceiling industrial facilities, warehouses and workshops." },
  { slug: "flood", option: "Flood Light", name: "LED Flood Light", type: "Outdoor & infrastructure", image: "/images/image-12.webp", desc: "Area lighting for outdoor spaces, building exteriors and open environments." },
  { slug: "explosion-proof", option: "Explosion-Proof Light", name: "LED Explosion Proof Light", type: "Industrial lighting", image: "/images/image-13.webp", desc: "Lighting options for demanding industrial and hazardous-location applications." },
  { slug: "sports", option: "Sports / Stadium Light", name: "LED Sports / Stadium Light", type: "Outdoor & infrastructure", image: "/images/image-14.webp", desc: "Lighting solutions for stadiums, courts and large sporting venues." },
  { slug: "street", option: "Car Parking / Street Light", name: "LED Car Parking / Street Light", type: "Outdoor & infrastructure", image: "/images/image-15.webp", desc: "Outdoor lighting for roads, pathways, parking areas and infrastructure." },
  { slug: "office", option: "Office Light", name: "LED Office Light", type: "Commercial lighting", image: "/images/image-16.webp", desc: "Lighting for workspaces, meeting rooms and commercial interiors." },
];
const count = products.length;
const warranty = "/images/5-years-warranty-Photoroom.png";

// On wide screens, scrolling steps through the products while the panel stays pinned.
const scrollMode = () =>
  matchMedia("(min-width: 900px) and (min-height: 600px)").matches &&
  !matchMedia("(prefers-reduced-motion: reduce)").matches;
const travel = () => (count - 1) * Math.max(230, innerHeight * 0.43);

export function ProductShowcase() {
  const [current, setCurrent] = useState(0);
  const runway = useRef<HTMLDivElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const visual = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lock = useRef(0);
  const shown = useRef(0);
  const touch = useRef<number | null>(null);
  const product = products[current];
  const pinTop = () => parseFloat(getComputedStyle(pin.current!).top) || 0;

  const go = (next: number) => {
    const i = (next + count) % count;
    setCurrent(i);
    if (!scrollMode()) return;
    lock.current = performance.now() + 180;
    const top = scrollY + runway.current!.getBoundingClientRect().top - pinTop();
    scrollTo({ top: top + (travel() * i) / (count - 1), behavior: "instant" });
  };

  useEffect(() => {
    if (shown.current === current) return;
    shown.current = current;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    [image.current, content.current].forEach((el, i) => {
      el?.getAnimations().forEach((a) => a.cancel());
      el?.animate(
        [{ opacity: 0.12, transform: i ? "translateY(18px)" : "scale(.96) translateX(12px)" }, { opacity: 1, transform: "none" }],
        { duration: 520, easing: "cubic-bezier(.18,.65,.22,1)" },
      );
    });
  }, [current]);

  useEffect(() => {
    let frame = 0;
    const track = () => {
      frame = 0;
      if (!scrollMode() || performance.now() < lock.current || dialog.current?.open) return;
      const box = runway.current!.getBoundingClientRect();
      const top = pinTop();
      if (box.top > top + 2 || box.bottom < pin.current!.offsetHeight + top - 2) return;
      const progress = Math.max(0, Math.min(1, (top - box.top) / travel()));
      setCurrent(Math.round(progress * (count - 1)));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(track);
    };
    const refresh = () => {
      const el = runway.current!;
      el.classList.toggle("scroll-active", scrollMode());
      el.style.setProperty("--runway-extra", scrollMode() ? `${travel()}px` : "0px");
      el.style.setProperty("--pin-size", `${Math.ceil(pin.current!.getBoundingClientRect().height)}px`);
    };
    refresh();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", refresh);
    window.addEventListener("load", refresh);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", refresh);
      window.removeEventListener("load", refresh);
    };
  }, []);

  const tilt = (event: React.PointerEvent) => {
    if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = visual.current!;
    const box = el.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    el.style.setProperty("--tilt-x", `${-y * 7}deg`);
    el.style.setProperty("--tilt-y", `${x * 7}deg`);
    el.style.setProperty("--shine-x", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--shine-y", `${(y + 0.5) * 100}%`);
  };
  const level = () => {
    visual.current!.style.setProperty("--tilt-x", "0deg");
    visual.current!.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <>
      <div className="showcase-runway" id="showcase-runway" ref={runway}>
        <div className="showcase-pin" id="showcase-pin" ref={pin}>
          <div
            className="showcase"
            id="showcase"
            aria-label="Interactive LED product showcase"
            aria-roledescription="carousel"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              go(current + (e.key === "ArrowRight" ? 1 : -1));
            }}
          >
            <div
              className="showcase-visual"
              id="showcase-visual"
              ref={visual}
              onPointerMove={tilt}
              onPointerLeave={level}
              onTouchStart={(e) => (touch.current = e.changedTouches[0].clientX)}
              onTouchEnd={(e) => {
                if (touch.current === null) return;
                const distance = e.changedTouches[0].clientX - touch.current;
                if (Math.abs(distance) > 45) go(current + (distance < 0 ? 1 : -1));
                touch.current = null;
              }}
            >
              <div className="showcase-image-wrap">
                <img id="feature-image" ref={image} src={product.image} alt={`Illustrative ${product.name}`} />
              </div>
              <img className="product-warranty" src={warranty} alt="5 years warranty" />
              <span className="image-counter" id="image-counter">
                0{current + 1} / 0{count}
              </span>
              <span className="dots" aria-hidden="true">
                {products.map((item, i) => (
                  <i key={item.slug} className={i === current ? "on" : undefined} />
                ))}
              </span>
              <button className="zoom-control" id="feature-zoom" type="button" aria-label="View larger product image" onClick={() => dialog.current?.showModal()}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </button>
            </div>
            <div className="showcase-copy">
              <p className="showcase-category" id="feature-type">{product.type}</p>
              <div className="feature-content" id="feature-content" ref={content} aria-live="polite">
                <h3 id="feature-name">{product.name}</h3>
                <p id="feature-desc">{product.desc}</p>
              </div>
              <button className="btn gold" id="feature-details" type="button" onClick={() => dialog.current?.showModal()}>
                Explore product
              </button>
              <div className="motion-controls" aria-label="Product motion controls">
                <button id="prev-product" type="button" aria-label="Previous product" onClick={() => go(current - 1)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m15 5-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </button>
                <button id="next-product" type="button" aria-label="Next product" onClick={() => go(current + 1)}>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </button>
              </div>
              <div className="motion-progress" aria-hidden="true">
                <span id="motion-bar" style={{ width: `${((current + 1) / count) * 100}%` }} />
              </div>
            </div>
          </div>
          <div className="product-grid" id="product-grid" role="group" aria-label="Select a lighting product">
            {products.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                className={i === current ? "product-card selected" : "product-card"}
                aria-pressed={i === current}
                onClick={() => go(i)}
              >
                <span className="thumb-image">
                  <img src={item.image} alt="" />
                </span>
                <span className="thumb-name">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <dialog id="product-dialog" ref={dialog} onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        <button className="close" aria-label="Close product details" onClick={() => dialog.current?.close()}>
          ×
        </button>
        <div className="dialog-photo">
          <img className="product-warranty" src={warranty} alt="5 years warranty" />
          <img id="dialog-image" src={product.image} alt={product.name} />
        </div>
        <div className="dialog-content">
          <p className="eyebrow dark">
            <span /> LED LIGHTING
          </p>
          <h2 id="dialog-title">{product.name}</h2>
          <p id="dialog-desc">{product.desc}</p>
          <p className="subcopy">Product specifications and availability can be confirmed during project consultation.</p>
          <button
            id="dialog-quote"
            className="btn navy"
            onClick={() => {
              setInterest(product.option);
              dialog.current?.close();
              document.getElementById("quote")?.scrollIntoView();
            }}
          >
            Enquire about this product
          </button>
          <p>
            <Link className="homepage-product-link" href={`/${product.slug}`}>
              View full product details
            </Link>
          </p>
        </div>
      </dialog>
    </>
  );
}
