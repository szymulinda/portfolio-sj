import { notFound } from "next/navigation";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import BlogArticleHeader from "@/components/blog/BlogArticleHeader";
import BlogAuthor from "@/components/blog/BlogAuthor";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import BlogReadingProgress from "@/components/blog/BlogReadingProgress";
import BlogRelated from "@/components/blog/BlogRelated";
import BlogStickyBar from "@/components/blog/BlogStickyBar";
import BlogTableOfContents from "@/components/blog/BlogTableOfContents";
import { pageMetadata } from "@/lib/metadata";
import { articleJsonLd, blogBreadcrumbList } from "@/lib/schema";
import {
  getAllPosts,
  getPostBySlug,
  getRelatedPostsInclusive,
} from "@/lib/blog/posts";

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

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { Content } = post;
  const related = getRelatedPostsInclusive(post.slug, 3);

  return (
    <main className="page-blog">
      <JsonLd data={blogBreadcrumbList(post.slug, post.title)} />
      <JsonLd
        data={articleJsonLd({
          slug: post.slug,
          title: post.title,
          description: post.description,
          publishedAt: post.publishedAt,
        })}
      />

      <BlogReadingProgress />
      <BlogStickyBar />

      <article className="blog-shell page-wrap" data-blog-article>
        <BlogArticleHeader
          category={post.category}
          title={post.title}
          lead={post.lead}
          publishedAt={post.publishedAt}
          wordCount={post.wordCount}
          summary={post.summary}
          draft={post.draft}
        />
        <BlogTableOfContents items={post.toc} variant="mobile" />

        <div className="blog-layout">
          <aside className="blog-layout__toc">
            <BlogTableOfContents items={post.toc} variant="desktop" />
          </aside>

          <div className="blog-prose">
            <Content />
            <BlogCtaCard place="blog-koniec" slug={post.slug} />
            <BlogAuthor />
            <BlogRelated posts={related} />
          </div>
        </div>
      </article>
    </main>
  );
}
