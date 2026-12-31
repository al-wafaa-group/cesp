"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const links = [
  ["/", "Home"],
  ["/about", "About us"],
  ["/products", "Product"],
  ["/services", "Service"],
  ["/case-study", "Case Study"],
  ["/gallery", "Gallery"],
  ["/blog", "Blog"],
  ["/contact", "Contact"],
];

export function TopBar() {
  return (
    <div className="top">
      <div className="wrap">
        <span>
          <a href="tel:+971525105986">+971 52 510 5986</a> ·{" "}
          <a href="mailto:info@cespledme.com">info@cespledme.com</a>
        </span>
        <span>Sharjah, UAE</span>
      </div>
    </div>
  );
}

export function Logo() {
  return (
    <>
      <img className="mark" src="/images/image-3.png" alt="" />
      <img className="word" src="/images/ceme.png" alt="CEME" />
    </>
  );
}

export function SiteHeader({
  current,
  variant = "inner",
}: {
  current?: string;
  variant?: "home" | "inner";
}) {
  const [open, setOpen] = useState(false);
  const [small, setSmall] = useState(false);
  const home = variant === "home";
  const navId = home ? "home-nav" : "inner-nav";

  useEffect(() => {
    if (!home) return;
    const onScroll = () => setSmall(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [home]);

  return (
    <header className={small ? "small" : undefined}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="CESP home">
          <Logo />
        </Link>
        <button
          className={home ? "home-mobile-menu" : "inner-menu-button"}
          aria-label="Toggle navigation"
          aria-controls={navId}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>
        <nav id={navId} className={open ? "menu-open" : undefined}>
          {links.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={current === href ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
        <Link className="btn" href="/contact#quote-form">
          Get a Quote
        </Link>
      </div>
    </header>
  );
}
