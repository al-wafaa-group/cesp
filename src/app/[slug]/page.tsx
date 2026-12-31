import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { InnerPage } from "@/components/InnerPage";
import { PageContent } from "@/components/PageContent";
import pageData from "@/data/pages.json";

type Page = {
  title: string;
  description: string;
  banner: string;
  section?: string;
  nav: string;
  badge: boolean;
};

const pages = pageData as unknown as Record<string, Page>;
const find = (slug: string) =>
  slug !== "blog" && Object.hasOwn(pages, slug) ? pages[slug] : undefined;

export function generateStaticParams() {
  return Object.keys(pages)
    .filter((slug) => slug !== "blog")
    .map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const page = find((await params).slug);
  return page ? { title: page.title, description: page.description } : {};
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const page = find(slug);
  if (!page?.section) notFound();

  return (
    <InnerPage
      title={page.title}
      description={page.description}
      banner={page.banner}
      current={`/${page.nav}`}
      badge={page.badge}
      parent={
        page.nav === "products" && slug !== "products"
          ? { href: "/products", label: "Products" }
          : undefined
      }
    >
      <PageContent html={page.section} />
    </InnerPage>
  );
}
