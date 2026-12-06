import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import BlogAuthorPhoto from "@/components/blog/BlogAuthorPhoto";
import {
  formatBlogDate,
  readingMinutes,
  type BlogCategory,
} from "@/lib/blog/types";

function CheckIcon() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M3.5 8.2 6.5 11l6-6.5" />
    </svg>
  );
}

export default function BlogArticleHeader({
  category,
  title,
  lead,
  publishedAt,
  wordCount,
  summary,
  draft,
}: {
  category: BlogCategory;
  title: string;
  lead: string;
  publishedAt: string;
  wordCount: number;
  summary: string[];
  draft?: boolean;
}) {
  const minutes = readingMinutes(wordCount);

  return (
    <header className="blog-header" data-blog-header>
      {draft ? (
        <p className="blog-header__draft">Szkic - noindex, poza listą produkcyjną</p>
      ) : null}
      <p className="blog-pill">{category}</p>
      <h1 className={`blog-header__title ${fraunces.className}`}>{title}</h1>
      <p className="blog-header__lead">{lead}</p>

      <div className="blog-meta">
        <BlogAuthorPhoto size={40} />
        <div className="blog-meta__text">
          <Link href="/o-mnie" className="blog-meta__author">
            Szymon Jurkun
          </Link>
          <p className="blog-meta__row">
            <time dateTime={publishedAt}>{formatBlogDate(publishedAt)}</time>
            <span aria-hidden>·</span>
            <span>{minutes} min czytania</span>
          </p>
        </div>
      </div>

      {summary.length > 0 ? (
        <div className="blog-summary">
          <p className="blog-summary__title">W skrócie</p>
          <ul className="blog-summary__list">
            {summary.map((item) => (
              <li key={item}>
                <span className="blog-summary__check">
                  <CheckIcon />
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}
