import JsonLd from "@/components/JsonLd";
import BlogCtaCard from "@/components/blog/BlogCtaCard";
import BlogPostCard from "@/components/blog/BlogPostCard";
import { fraunces } from "@/lib/fonts";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList } from "@/lib/schema";
import { getPostsForIndex } from "@/lib/blog/posts";

export const metadata = pageMetadata({
  title: "Blog - strony i klienci z Google dla firm budowlanych",
  description:
    "Poradniki dla właścicieli firm budowlanych i remontowych: koszty strony, wizytówka Google, źródła klientów.",
  path: "/blog",
});

export default async function BlogIndexPage({
  searchParams,
}: {
  searchParams: Promise<{ szkice?: string }>;
}) {
  const params = await searchParams;
  const showDrafts =
    process.env.NODE_ENV === "development" && params.szkice === "1";
  const posts = getPostsForIndex(showDrafts);
  const [featured, ...rest] = posts;

  return (
    <main className="page-blog">
      <JsonLd data={breadcrumbList("/blog", "Blog")} />

      <div className="blog-shell page-wrap">
        <header className="blog-index-hero">
          <p className="blog-pill">PORADNIKI</p>
          <h1 className={`blog-header__title ${fraunces.className}`}>
            Poradniki dla firm budowlanych
          </h1>
          <p className="blog-header__lead">
            Skąd brać zlecenia, ile kosztuje strona i jak ustawić wizytówkę Google - bez żargonu.
          </p>
          {showDrafts ? (
            <p className="blog-header__draft mt-4">Podgląd szkiców (?szkice=1, tylko lokalnie)</p>
          ) : null}
        </header>

        {posts.length === 0 ? (
          <p className="blog-p" style={{ marginTop: 40 }}>
            Pierwsze artykuły są w redakcji. Wróć wkrótce albo napisz przez formularz na stronie
            oferty.
          </p>
        ) : (
          <ul className="blog-index-grid">
            {featured ? (
              <li>
                <BlogPostCard post={featured} featured />
              </li>
            ) : null}
            {rest.map((post) => (
              <li key={post.slug}>
                <BlogPostCard post={post} />
              </li>
            ))}
          </ul>
        )}

        <div className="blog-index-cta">
          <BlogCtaCard place="blog-lista" />
        </div>
      </div>
    </main>
  );
}
