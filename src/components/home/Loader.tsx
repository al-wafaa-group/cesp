"use client";

import { useEffect, useState } from "react";

export function Loader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done) return;
    const html = document.documentElement;
    html.classList.add("loading");
    const started = Date.now();
    let timer: number | undefined;
    const finish = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => setDone(true), Math.max(0, 1900 - (Date.now() - started)));
    };
    const fallback = window.setTimeout(finish, 5000);
    if (document.readyState === "complete") finish();
    else window.addEventListener("load", finish);
    return () => {
      clearTimeout(timer);
      clearTimeout(fallback);
      window.removeEventListener("load", finish);
      html.classList.remove("loading");
    };
  }, [done]);

  return (
    <div className={done ? "loader done" : "loader"} role="status" aria-label="Loading">
      <div className="ring">
        <img className="m" src="/images/image-3.png" alt="" />
      </div>
      <img className="w" src="/images/ceme.png" alt="CEME" />
      <div className="bar" />
    </div>
  );
}
