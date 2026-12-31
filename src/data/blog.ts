import blog1 from "./blog-data.json";
import blog2 from "./blog-data-2.json";

export type Block = { tag?: string; text?: string; src?: string; alt?: string };
export type Post = {
  slug: string;
  title: string;
  date: string;
  image?: string;
  blocks?: Block[];
};

export const posts = [...blog1, ...blog2] as Post[];

export function excerpt(post: Post, limit: number) {
  for (const block of post.blocks ?? []) {
    if (block.text && block.tag !== "img") {
      const words = block.text.split(/\s+/).filter(Boolean);
      if (!words.length) continue;
      return words.slice(0, limit).join(" ") + (words.length > limit ? "…" : "");
    }
  }
  return "Lighting insights from CESP.";
}

export const media = (src?: string) =>
  src?.startsWith("https://www.cespledme.com/wp-content/uploads/")
    ? src
    : "/images/image-6.jpg";
