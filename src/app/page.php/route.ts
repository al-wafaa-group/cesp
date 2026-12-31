// Inner pages of the website, ported from the supplied page.php.
import type { NextRequest } from "next/server";
import blog1 from "./blog-data.json";
import blog2 from "./blog-data-2.json";
import pageData from "./pages.json";
import shell from "./shell.json";

type Block = { tag?: string; text?: string; src?: string; alt?: string };
type Post = {
  slug: string;
  title: string;
  date: string;
  image?: string;
  blocks?: Block[];
};
type Page = {
  title: string;
  description: string;
  banner: string;
  section: string;
  nav: string;
  badge: boolean;
};

const posts = [...blog1, ...blog2] as Post[];
const pages = pageData as unknown as Record<string, Page>;

const nav: Record<string, string> = {
  about: "About us",
  products: "Product",
  services: "Service",
  "case-study": "Case Study",
  gallery: "Gallery",
  blog: "Blog",
  contact: "Contact",
};

const escapes: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#039;",
};
const e = (v: unknown) => String(v ?? "").replace(/[&<>"']/g, (c) => escapes[c]);

function excerpt(post: Post, limit: number) {
  for (const block of post.blocks ?? []) {
    if (block.text && block.tag !== "img") {
      const words = block.text.split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      return words.slice(0, limit).join(" ") + (words.length > limit ? "…" : "");
    }
  }
  return "Lighting insights from CESP.";
}

const media = (v?: string) =>
  v?.startsWith("https://www.cespledme.com/wp-content/uploads/")
    ? v
    : "images/image-6.jpg";

function blogList(q: string, requested: number) {
  const matching = q
    ? posts.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
    : posts;
  const per = 12;
  const maxPage = Math.max(1, Math.ceil(matching.length / per));
  const pg = Math.max(1, Math.min(maxPage, requested));

  let html = `<section class="in-section"><div class="in-blog-top"><h2>All blogs</h2><form class="in-blog-search" action="page.php" method="get"><input type="hidden" name="p" value="blog"><label for="blog-query">Search articles</label><div><input id="blog-query" name="q" value="${e(q)}" placeholder="Search by title"><button class="btn" type="submit">Search</button></div></form></div><p class="in-archive-count">${matching.length} articles${q ? " matching your search" : ""}</p>`;
  if (!matching.length)
    html += `<p>No matching articles. <a class="in-link" href="page.php?p=blog">View all articles</a></p>`;
  html += `<div class="in-grid in-three in-blog-grid">`;
  for (const post of matching.slice((pg - 1) * per, pg * per)) {
    const link = e(`page.php?p=post-${encodeURIComponent(post.slug)}`);
    html += `<article class="in-card blog-card"><a href="${link}"><img class="in-card-img" loading="lazy" src="${e(media(post.image))}" alt="${e(post.title)}" onerror="this.onerror=null;this.src='images/image-6.jpg'"></a><div class="in-card-body"><span class="in-case-category">${e(post.date)}</span><h3><a href="${link}">${e(post.title)}</a></h3><p>${e(excerpt(post, 20))}</p><a class="in-link" href="${link}">Read article ↗</a></div></article>`;
  }
  html += `</div><nav class="in-pagination" aria-label="Blog pages">`;
  for (let i = 1; i <= maxPage; i++) {
    const target = `page.php?p=blog&pg=${i}${q ? `&q=${encodeURIComponent(q)}` : ""}`;
    html += `<a href="${e(target)}"${i === pg ? ' aria-current="page"' : ""}>${i}</a>`;
  }
  return html + `</nav></section>`;
}

function article(post: Post): Page {
  let body = `<section class="in-section in-article"><a class="in-link" href="page.php?p=blog">← Back to all blogs</a><p class="in-article-date">${e(post.date)}</p>`;
  if (post.image)
    body += `<img class="in-article-cover" src="${e(media(post.image))}" alt="${e(post.title)}" onerror="this.style.display='none'">`;
  let list = false;
  for (const block of post.blocks ?? []) {
    const tag = block.tag ?? "p";
    const text = block.text ?? "";
    if (tag !== "li" && list) {
      body += "</ul>";
      list = false;
    }
    if (tag === "img") {
      if (block.src)
        body += `<img class="in-article-inline" loading="lazy" src="${e(media(block.src))}" alt="${e(block.alt)}" onerror="this.style.display='none'">`;
    } else if (tag === "li") {
      if (!list) {
        body += "<ul>";
        list = true;
      }
      body += `<li>${e(text)}</li>`;
    } else if (["h2", "h3", "h4", "h5"].includes(tag)) {
      body += `<h2>${e(text)}</h2>`;
    } else if (tag === "blockquote") {
      body += `<blockquote>${e(text)}</blockquote>`;
    } else {
      body += `<p>${e(text).replace(/\n/g, "<br />\n")}</p>`;
    }
  }
  if (list) body += "</ul>";
  return {
    title: post.title,
    description: excerpt(post, 24),
    banner: media(post.image),
    section: body + "</section>",
    nav: "blog",
    badge: false,
  };
}

export function GET(request: NextRequest) {
  const params = request.nextUrl.searchParams;
  let key = params.get("p") ?? "about";
  let status = 200;
  let page: Page | undefined = Object.hasOwn(pages, key) ? pages[key] : undefined;

  if (key === "blog") {
    const q = (params.get("q") ?? "").trim().slice(0, 200);
    const pg = Number.parseInt(params.get("pg") ?? "1", 10) || 1;
    page = {
      ...pages.blog,
      section: blogList(q, pg),
      description:
        "Explore our published LED lighting insights, applications and project updates.",
    };
  } else if (key.startsWith("post-")) {
    const post = posts.find((p) => p.slug === key.slice(5));
    if (post) page = article(post);
  }
  if (!page) {
    status = 404;
    key = "about";
    page = pages.about;
  }

  const current = page.nav;
  const links = (mark: boolean) =>
    Object.entries(nav)
      .map(
        ([k, v]) =>
          `<a href="page.php?p=${e(k)}"${mark && current === k ? ' aria-current="page"' : ""}>${e(v)}</a>`,
      )
      .join("");
  const badge = page.badge
    ? `<img class="in-hero-warranty" src="images/5-years-warranty-Photoroom.png" alt="5 years warranty">`
    : "";
  const crumb =
    current === "products" && key !== "products"
      ? `<a href="page.php?p=products">Products</a><span aria-hidden="true">/</span>`
      : "";
  const logo = `<img class="mark" src="images/image-3.png" alt=""><img class="word" src="images/ceme.png" alt="CEME">`;

  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${e(page.title)} | CESP LED</title><meta name="description" content="${e(page.description)}"><link rel="stylesheet" href="style.css">${shell.styles}</head><body class="inner-page">
<div class="top"><div class="wrap"><span><a href="tel:+971525105986">+971 52 510 5986</a> · <a href="mailto:info@cespledme.com">info@cespledme.com</a></span><span>Sharjah, UAE</span></div></div>
<header><div class="wrap"><a class="logo" href="index.html" aria-label="CESP home">${logo}</a><button class="inner-menu-button" aria-label="Toggle menu" aria-expanded="false" aria-controls="inner-nav">Menu</button><nav id="inner-nav"><a href="index.html">Home</a>${links(true)}</nav><a class="btn" href="page.php?p=contact#quote-form">Get a Quote</a></div></header>
<div class="inner-hero" style="background-image:url('${e(page.banner)}')">${badge}<div class="wrap"><div class="inner-breadcrumb"><a href="index.html">Home</a><span aria-hidden="true">/</span>${crumb}<span>${e(page.title)}</span></div><h1>${e(page.title)}</h1><p>${e(page.description)}</p></div></div>
<main class="inner-main">${page.section}</main>
<footer><div class="wrap"><div class="inner-footer-links"><div><span class="flogo logo">${logo}</span><p>Your Professional Power Saving Partner</p></div><div><h4>Company</h4>${links(false)}</div><div><h4>Contact</h4><a href="tel:+971525105986">+971 52 510 5986</a><a href="mailto:info@cespledme.com">info@cespledme.com</a><p>Warehouse No. 13, Industrial Area, Sharjah, UAE</p></div></div><div class="copy">© ${new Date().getFullYear()} CESP Electrical Middle East FZC. All rights reserved.</div></div></footer>${shell.tail}`;

  return new Response(html, {
    status,
    headers: { "Content-Type": "text/html; charset=UTF-8" },
  });
}
