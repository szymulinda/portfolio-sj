import type { Metadata } from "next";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";
import { ZleceniaVideo } from "@/components/zlecenia/ZleceniaVideo";
import { ZleceniaReviews } from "@/components/zlecenia/ZleceniaReviews";
import { ZleceniaFeatureList } from "@/components/zlecenia/ZleceniaFeatureList";
import { ZleceniaTrackedLink } from "@/components/zlecenia/ZleceniaTrackedLink";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  ShieldCheckIcon,
} from "@/components/zlecenia/ZleceniaIcons";

export const metadata: Metadata = {
  title: "Zlecenia z Google - krótki film",
  description:
    "Więcej zleceń z Google dla Twojej firmy budowlanej za 990 zł miesięcznie.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaFilmPage() {
  const f = ZLECENIA_COPY.film;

  return (
    <>
      <main
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          padding: "22px 20px 72px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ZleceniaLogo />
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 3.9vw, 50px)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginTop: "22px",
          }}
        >
          {f.h1Before}
          <span
            style={{
              display: "block",
              marginTop: "6px",
              fontStyle: "italic",
              color: "#E8500E",
              fontSize: "1em",
            }}
          >
            {f.h1Accent}
          </span>
        </h1>

        <div style={{ marginTop: "26px", maxWidth: "720px", marginLeft: "auto", marginRight: "auto" }}>
          <ZleceniaVideo variant="film" strona="/zlecenia-z-google/film" />
        </div>

        <div style={{ marginTop: "26px" }}>
          <ZleceniaTrackedLink
            href="/zlecenia-z-google/rozmowa"
            event="zlecenia_cta_rozmowa"
            strona="/zlecenia-z-google/film"
            miejsce="film-cta"
            className="cta cta-pulse zlecenia-cta-film"
            style={{ maxWidth: "560px", width: "100%" }}
          >
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                fontWeight: 800,
                fontSize: "22px",
                lineHeight: 1.15,
              }}
            >
              <span>{f.ctaTitle}</span>
              <ArrowRightIcon size={22} />
            </span>
            <span
              style={{
                fontWeight: 500,
                fontSize: "15px",
                lineHeight: 1.25,
                opacity: 0.95,
              }}
            >
              {f.ctaSub}
            </span>
          </ZleceniaTrackedLink>
        </div>

        <p
          style={{
            margin: "14px 0 0",
            fontSize: "15px",
            color: "#52525B",
          }}
        >
          {f.subLine}
        </p>

        <div style={{ marginTop: "40px" }}>
          <ZleceniaReviews />
        </div>

        <details className="zlecenia-film-details">
          <summary>
            <span>{f.detailsTitle}</span>
            <span className="zlecenia-details-chevron" aria-hidden="true">
              <ChevronDownIcon size={22} />
            </span>
          </summary>
          <div style={{ paddingBottom: "24px" }}>
            <ZleceniaFeatureList variant="film" />
          </div>
        </details>

        <section style={{ marginTop: "56px" }}>
          <h2
            style={{
              fontSize: "clamp(28px, 3.6vw, 40px)",
              fontWeight: 800,
              lineHeight: 1.15,
            }}
          >
            {f.noTalkHeading}
          </h2>

          <div style={{ marginTop: "20px" }}>
            <ZleceniaTrackedLink
              href="/zlecenia-z-google/start"
              event="zlecenia_cta_start"
              strona="/zlecenia-z-google/film"
              miejsce="film-start"
              className="cta zlecenia-cta-dark zlecenia-cta-tall"
              style={{ maxWidth: "520px", width: "100%" }}
            >
              <span>{f.noTalkCta}</span>
              <ArrowRightIcon size={22} />
            </ZleceniaTrackedLink>
          </div>

          <div
            style={{
              marginTop: "16px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            <span className="zlecenia-shield">
              <ShieldCheckIcon size={20} />
              <span>{f.shieldText}</span>
            </span>
          </div>
        </section>
      </main>

      <ZleceniaFooter withTopBorder />
    </>
  );
}
