import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import SectionShell from "@/components/SectionShell";
import JsonLd from "@/components/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { breadcrumbList } from "@/lib/schema";
import { getPublishedPosts } from "@/lib/blog/posts";
import { InlineLink } from "@/components/InlineLink";

export const metadata = pageMetadata({
  title: "Blog - strony i klienci z Google dla firm budowlanych",
  description:
    "Poradniki dla właścicieli firm budowlanych i remontowych: koszty strony, wizytówka Google, źródła klientów.",
  path: "/blog",
});

function formatDate(iso: string) {
  const [year, month, day] = iso.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndexPage() {
  const posts = getPublishedPosts();

  return (
    <main>
      <JsonLd data={breadcrumbList("/blog", "Blog")} />
      <SectionShell label="Blog">
        <h1 className={fraunces.className}>Poradniki dla firm budowlanych</h1>
        <p className="lead mt-6 max-w-[70ch]">
          Krótkie teksty o stronie, wizytówce Google i zdobywaniu klientów - bez żargonu. Oferta
          wdrożenia:{" "}
          <InlineLink href="/strony-dla-firm-budowlanych">
            strony dla firm budowlanych
          </InlineLink>
          .
        </p>

        {posts.length === 0 ? (
          <p className="body-copy mt-12 max-w-[70ch]">
            Pierwsze artykuły są w redakcji. Wróć wkrótce albo napisz przez{" "}
            <InlineLink href="/strony-dla-firm-budowlanych#formularz">
              formularz na stronie oferty
            </InlineLink>
            .
          </p>
        ) : (
          <ul className="mt-12 max-w-[70ch] space-y-10">
            {posts.map((post) => (
              <li key={post.slug} className="border-b border-[var(--line)] pb-10 last:border-b-0">
                <p className="label text-[var(--text-subtle)]">{formatDate(post.publishedAt)}</p>
                <h2 className={`${fraunces.className} mt-3 text-[clamp(1.4rem,2.5vw,1.9rem)]`}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[var(--accent)]"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="body-copy mt-3">{post.description}</p>
                <p className="mt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="font-medium text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
                  >
                    Czytaj dalej
                  </Link>
                </p>
              </li>
            ))}
          </ul>
        )}
      </SectionShell>
    </main>
  );
}
