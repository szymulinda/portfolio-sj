import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import { readingMinutes, type BlogPostMeta } from "@/lib/blog/types";

export default function BlogRelated({ posts }: { posts: BlogPostMeta[] }) {
  if (posts.length === 0) return null;

  return (
    <section className="blog-related" aria-labelledby="blog-related-heading">
      <h2 id="blog-related-heading" className={`blog-related__heading ${fraunces.className}`}>
        Przeczytaj też
      </h2>
      <ul className="blog-related__grid">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/blog/${post.slug}`} className="blog-card blog-card--related">
              <span className="blog-pill blog-pill--sm">{post.category}</span>
              <span className={`blog-card__title ${fraunces.className}`}>{post.title}</span>
              <span className="blog-card__lead">{post.lead}</span>
              <span className="blog-card__meta">{readingMinutes(post.wordCount)} min czytania</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
