"use client";

import BudowlaneContactForm, {
  type BudowlaneFormZrodlo,
} from "@/components/BudowlaneContactForm";
import { BudowlaneFormProvider } from "@/components/budowlane/BudowlaneFormContext";
import { PHONE_TEL } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";

type Place = Exclude<BudowlaneFormZrodlo, "landing">;

export default function BlogCtaCard({
  place,
  slug,
}: {
  place: Place;
  slug?: string;
}) {
  const isAnchor = place === "blog-koniec" || place === "blog-lista";

  return (
    <aside
      id={isAnchor ? "formularz" : undefined}
      className={`blog-cta budowlane-hero-card${isAnchor ? " scroll-mt-[5.5rem]" : ""}`}
      aria-label="Bezpłatne sprawdzenie"
    >
      <h2 className="budowlane-hero-card__title">
        Bezpłatne sprawdzenie Twojej firmy w Google
      </h2>

      <BudowlaneFormProvider
        syncUrl={false}
        analyticsPlace={place}
        analyticsSlug={slug}
      >
        <BudowlaneContactForm zrodlo={place} slug={slug} embedded />
      </BudowlaneFormProvider>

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
