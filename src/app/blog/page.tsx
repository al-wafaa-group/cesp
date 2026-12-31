import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { FallbackImage } from "@/components/FallbackImage";
import { InnerPage } from "@/components/InnerPage";
import pages from "@/data/pages.json";
import { excerpt, media, posts } from "@/data/blog";

const description = "Explore our published LED lighting insights, applications and project updates.";
export const metadata: Metadata = { title: pages.blog.title, description };

const PER_PAGE = 12;

async function Articles({ searchParams }: Pick<PageProps<"/blog">, "searchParams">) {
  const params = await searchParams;
  const q = (typeof params.q === "string" ? params.q : "").trim().slice(0, 200);
  const matching = q
    ? posts.filter((post) => post.title.toLowerCase().includes(q.toLowerCase()))
    : posts;
  const maxPage = Math.max(1, Math.ceil(matching.length / PER_PAGE));
  const requested = Number.parseInt(String(params.pg ?? "1"), 10) || 1;
  const pg = Math.max(1, Math.min(maxPage, requested));

  return (
    <section className="in-section">
      <div className="in-blog-top">
        <h2>All blogs</h2>
        <form className="in-blog-search" action="/blog">
          <label htmlFor="blog-query">Search articles</label>
          <div>
            <input key={q} id="blog-query" name="q" defaultValue={q} placeholder="Search by title" />
            <button className="btn" type="submit">
              Search
            </button>
          </div>
        </form>
      </div>
      <p className="in-archive-count">
        {matching.length} articles{q ? " matching your search" : ""}
      </p>
      {!matching.length && (
        <p>
          No matching articles.{" "}
          <Link className="in-link" href="/blog">
            View all articles
          </Link>
        </p>
      )}
      <div className="in-grid in-three in-blog-grid">
        {matching.slice((pg - 1) * PER_PAGE, pg * PER_PAGE).map((post) => {
          const href = `/blog/${encodeURIComponent(post.slug)}`;
          return (
            <article className="in-card blog-card" key={post.slug}>
              <Link href={href}>
                <FallbackImage
                  className="in-card-img"
                  loading="lazy"
                  src={media(post.image)}
                  fallback="/images/image-6.jpg"
                  alt={post.title}
                />
              </Link>
              <div className="in-card-body">
                <span className="in-case-category">{post.date}</span>
                <h3>
                  <Link href={href}>{post.title}</Link>
                </h3>
                <p>{excerpt(post, 20)}</p>
                <Link className="in-link" href={href}>
                  Read article ↗
                </Link>
              </div>
            </article>
          );
        })}
      </div>
      <nav className="in-pagination" aria-label="Blog pages">
        {Array.from({ length: maxPage }, (_, i) => i + 1).map((n) => (
          <Link
            key={n}
            href={{ pathname: "/blog", query: q ? { pg: n, q } : { pg: n } }}
            aria-current={n === pg ? "page" : undefined}
          >
            {n}
          </Link>
        ))}
      </nav>
    </section>
  );
}

export default function Page({ searchParams }: PageProps<"/blog">) {
  return (
    <InnerPage
      title={pages.blog.title}
      description={description}
      banner={pages.blog.banner}
      current="/blog"
      badge={pages.blog.badge}
    >
      <Suspense fallback={<p>Loading articles…</p>}>
        <Articles searchParams={searchParams} />
      </Suspense>
    </InnerPage>
  );
}
