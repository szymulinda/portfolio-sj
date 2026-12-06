"use client";

import Link from "next/link";
import { BLOG_TRADES, budowlaneFormUrl } from "@/lib/blog/trades";
import { PHONE_TEL } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";

type Place = "blog-srodek" | "blog-koniec" | "blog-lista";

export default function BlogCtaCard({
  place,
  slug,
}: {
  place: Place;
  slug?: string;
}) {
  return (
    <aside className="blog-cta budowlane-hero-card" aria-label="Bezpłatne sprawdzenie">
      <h2 className="budowlane-hero-card__title">
        Bezpłatne sprawdzenie Twojej firmy w Google
      </h2>

      <div className="budowlane-hero-card__progress" aria-label="Krok 1 z 3">
        <span className="budowlane-hero-card__progress-label">Krok 1 z 3</span>
        <div className="budowlane-hero-card__segments" aria-hidden>
          <span className="is-active" />
          <span />
          <span />
        </div>
      </div>

      <p className="budowlane-hero-card__question">Czym się zajmujesz?</p>

      <div
        className="budowlane-tiles budowlane-tiles--hero"
        role="list"
        aria-label="Wybierz branżę"
      >
        {BLOG_TRADES.map((trade) => (
          <Link
            key={trade.slug}
            href={budowlaneFormUrl(trade.slug)}
            role="listitem"
            className="budowlane-tile budowlane-tile--hero"
            onClick={() =>
              trackBudowlane("formularz-start", {
                miejsce: place,
                ...(slug ? { slug } : {}),
                branza: trade.slug,
              })
            }
          >
            {trade.label}
          </Link>
        ))}
      </div>

      <a
        href={`tel:${PHONE_TEL}`}
        className="blog-cta__phone"
        onClick={() =>
          trackBudowlane("telefon", {
            miejsce: place,
            ...(slug ? { slug } : {}),
          })
        }
      >
        <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
          <path d="M6.5 4.5h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3A2 2 0 0 1 17.5 19.5 13.5 13.5 0 0 1 4.5 6.5a2 2 0 0 1 2-2Z" />
        </svg>
        Zadzwoń: 693 720 677
      </a>
    </aside>
  );
}
