import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import { readingMinutes, type BlogPostMeta } from "@/lib/blog/types";

export default function BlogPostCard({
  post,
  featured = false,
}: {
  post: BlogPostMeta;
  featured?: boolean;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className={`blog-card budowlane-card--hover ${featured ? "blog-card--featured" : ""}`}
    >
      <span className="blog-pill blog-pill--sm">{post.category}</span>
      <span className={`blog-card__title ${fraunces.className}`}>{post.title}</span>
      <span className="blog-card__lead">{post.lead}</span>
      <span className="blog-card__footer">
        <span>{readingMinutes(post.wordCount)} min czytania</span>
        <span className="blog-card__arrow" aria-hidden>
          →
        </span>
      </span>
    </Link>
  );
}
