import type { BlogPost, BlogPostMeta } from "@/lib/blog/types";
import {
  meta as kosztMeta,
  Content as KosztContent,
} from "@/lib/blog/articles/ile-kosztuje-strona-internetowa-firmy-budowlanej";
import {
  meta as wizytowkaMeta,
  Content as WizytowkaContent,
} from "@/lib/blog/articles/wizytowka-google-firma-budowlana";
import {
  meta as klienciMeta,
  Content as KlienciContent,
} from "@/lib/blog/articles/jak-zdobyc-klientow-firma-budowlana-internet";
import {
  meta as remontMeta,
  Content as RemontContent,
} from "@/lib/blog/articles/strona-internetowa-dla-firmy-remontowej";

const posts: BlogPost[] = [
  { ...kosztMeta, Content: KosztContent },
  { ...wizytowkaMeta, Content: WizytowkaContent },
  { ...klienciMeta, Content: KlienciContent },
  { ...remontMeta, Content: RemontContent },
];

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedPosts(): BlogPostMeta[] {
  return getAllPosts()
    .filter((post) => !post.draft)
    .map(({ Content: _Content, ...meta }) => meta);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPublishedPostSlugs(): string[] {
  return getPublishedPosts().map((post) => post.slug);
}
