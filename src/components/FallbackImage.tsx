"use client";

// Blog pictures live on an external site; swap in a local one (or hide) if they fail.
export function FallbackImage({
  src,
  fallback,
  ...props
}: React.ImgHTMLAttributes<HTMLImageElement> & { src: string; fallback?: string }) {
  const recover = (img: HTMLImageElement | null) => {
    if (!img || !img.complete || img.naturalWidth) return;
    if (!fallback) img.style.display = "none";
    else if (img.getAttribute("src") !== fallback) img.src = fallback;
  };
  return (
    <img {...props} src={src} alt={props.alt ?? ""} ref={recover} onError={(e) => recover(e.currentTarget)} />
  );
}
