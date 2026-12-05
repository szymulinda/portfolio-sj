import type { ReactNode } from "react";

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  /** ISO date YYYY-MM-DD */
  publishedAt: string;
  draft: boolean;
  /** Section ids and titles for TOC */
  toc: { id: string; title: string }[];
};

export type BlogPost = BlogPostMeta & {
  Content: () => ReactNode;
};
