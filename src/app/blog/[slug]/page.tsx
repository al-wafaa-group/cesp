import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FallbackImage } from "@/components/FallbackImage";
import { InnerPage } from "@/components/InnerPage";
import { excerpt, media, posts, type Block } from "@/data/blog";

const find = (slug: string) => posts.find((post) => post.slug === decodeURIComponent(slug));

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = find((await params).slug);
  return post ? { title: post.title, description: excerpt(post, 24) } : {};
}

function body(blocks: Block[]) {
  const out: React.ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    out.push(
      <ul key={`list-${out.length}`}>
        {items.map((text, i) => (
          <li key={i}>{text}</li>
        ))}
      </ul>,
    );
    items = [];
  };

  for (const { tag = "p", text = "", src, alt } of blocks) {
    if (tag === "li") {
      items.push(text);
      continue;
    }
    flush();
    const key = out.length;
    if (tag === "img") {
      if (src)
        out.push(
          <FallbackImage
            key={key}
            className="in-article-inline"
            loading="lazy"
            src={media(src)}
            alt={alt}
          />,
        );
    } else if (["h2", "h3", "h4", "h5"].includes(tag)) {
      out.push(<h2 key={key}>{text}</h2>);
    } else if (tag === "blockquote") {
      out.push(<blockquote key={key}>{text}</blockquote>);
    } else {
      out.push(
        <p key={key} style={{ whiteSpace: "pre-line" }}>
          {text}
        </p>,
      );
    }
  }
  flush();
  return out;
}

export default async function Page({ params }: PageProps<"/blog/[slug]">) {
  const post = find((await params).slug);
  if (!post) notFound();

  return (
    <InnerPage
      title={post.title}
      description={excerpt(post, 24)}
      banner={media(post.image)}
      current="/blog"
    >
      <section className="in-section in-article">
        <Link className="in-link" href="/blog">
          ← Back to all blogs
        </Link>
        <p className="in-article-date">{post.date}</p>
        {post.image && (
          <FallbackImage className="in-article-cover" src={media(post.image)} alt={post.title} />
        )}
        {body(post.blocks ?? [])}
      </section>
    </InnerPage>
  );
}
