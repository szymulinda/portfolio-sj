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
  meta as zleceniaMeta,
  Content as ZleceniaContent,
} from "@/lib/blog/articles/jak-pozyskac-zlecenia-budowlane";
import {
  meta as remontMeta,
  Content as RemontContent,
} from "@/lib/blog/articles/strona-internetowa-dla-firmy-remontowej";
import {
  meta as reklamaMeta,
  Content as ReklamaContent,
} from "@/lib/blog/articles/reklama-firmy-budowlanej";
import {
  meta as widocznoscMeta,
  Content as WidocznoscContent,
} from "@/lib/blog/articles/jak-sprawdzic-czy-firma-jest-widoczna-w-google";
import {
  meta as fixlyMeta,
  Content as FixlyContent,
} from "@/lib/blog/articles/fixly-oferteo-czy-wlasna-strona";

const posts: BlogPost[] = [
  { ...kosztMeta, Content: KosztContent },
  { ...wizytowkaMeta, Content: WizytowkaContent },
  { ...zleceniaMeta, Content: ZleceniaContent },
  { ...remontMeta, Content: RemontContent },
  { ...reklamaMeta, Content: ReklamaContent },
  { ...widocznoscMeta, Content: WidocznoscContent },
  { ...fixlyMeta, Content: FixlyContent },
];

function toMeta({ Content: _Content, ...meta }: BlogPost): BlogPostMeta {
  return meta;
}

export function getAllPosts(): BlogPost[] {
  return [...posts].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getPublishedPosts(): BlogPostMeta[] {
  return getAllPosts()
    .filter((post) => !post.draft)
    .map(toMeta);
}

/** Published posts, or all posts when includeDrafts (dev ?szkice=1 only). */
export function getPostsForIndex(includeDrafts = false): BlogPostMeta[] {
  return getAllPosts()
    .filter((post) => includeDrafts || !post.draft)
    .map(toMeta);
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return posts.find((post) => post.slug === slug);
}

export function getPublishedPostSlugs(): string[] {
  return getPublishedPosts().map((post) => post.slug);
}

export function getRelatedPosts(slug: string, limit = 3): BlogPostMeta[] {
  return getAllPosts()
    .filter((post) => post.slug !== slug && !post.draft)
    .slice(0, limit)
    .map(toMeta);
}

/** Related for drafts too (dev preview) - prefer non-draft, then any other. */
export function getRelatedPostsInclusive(slug: string, limit = 3): BlogPostMeta[] {
  const others = getAllPosts().filter((post) => post.slug !== slug);
  const published = others.filter((p) => !p.draft);
  const pool = published.length >= limit ? published : others;
  return pool.slice(0, limit).map(toMeta);
}
