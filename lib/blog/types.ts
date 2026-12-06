import type { ReactNode } from "react";

export type BlogCategory =
  | "KLIENCI Z GOOGLE"
  | "KOSZTY"
  | "WIZYTÓWKA GOOGLE"
  | "WIDOCZNOŚĆ"
  | "PORTALE"
  | "REKLAMA"
  | "STRONY";

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date YYYY-MM-DD */
  publishedAt: string;
  draft: boolean;
  category: BlogCategory;
  /** 1-2 sentence lead under H1 */
  lead: string;
  /** "W skrócie" bullets */
  summary: string[];
  /** Approximate word count for reading time */
  wordCount: number;
  /** Section ids and titles for TOC */
  toc: { id: string; title: string }[];
};

export type BlogPost = BlogPostMeta & {
  Content: () => ReactNode;
};

export function readingMinutes(wordCount: number) {
  return Math.max(1, Math.round(wordCount / 200));
}

export function formatBlogDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
