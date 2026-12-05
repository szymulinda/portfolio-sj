import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { fraunces } from "@/lib/fonts";
import SectionShell from "@/components/SectionShell";
import JsonLd from "@/components/JsonLd";
import TableOfContents from "@/components/blog/TableOfContents";
import BlogCta from "@/components/blog/BlogCta";
import { pageMetadata } from "@/lib/metadata";
import { articleJsonLd, blogBreadcrumbList } from "@/lib/schema";
import { getAllPosts, getPostBySlug } from "@/lib/blog/posts";
import { InlineLink } from "@/components/InlineLink";

type Params = { slug: string };

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    robots: post.draft ? { index: false, follow: false } : undefined,
  });
}

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { Content } = post;

  return (
    <main>
      <JsonLd data={blogBreadcrumbList(post.slug, post.title)} />
      {!post.draft ? (
        <JsonLd
          data={articleJsonLd({
            slug: post.slug,
            title: post.title,
            description: post.description,
            publishedAt: post.publishedAt,
          })}
        />
      ) : null}

      <SectionShell label="Artykuł">
        {post.draft ? (
          <p className="label mb-4 text-[var(--accent)]">Szkic - noindex, poza listą bloga</p>
        ) : null}
        <h1 className={fraunces.className}>{post.title}</h1>
        <p className="mt-4 text-[0.95rem] text-[var(--text-subtle)]">
          {formatDate(post.publishedAt)} · Autor:{" "}
          <InlineLink href="/o-mnie">Szymon Jurkun</InlineLink>
        </p>
        <TableOfContents items={post.toc} />
        <div className="mt-4 max-w-[70ch]">
          <Content />
        </div>
        <BlogCta />
      </SectionShell>
    </main>
  );
}
