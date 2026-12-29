import type { Metadata } from "next";
import Image from "next/image";
import {
  PHONE,
  PHONE_DISPLAY,
  STEPS,
  ZLECENIA_COPY,
} from "@/lib/zlecenia-config";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";
import { ZleceniaReviews } from "@/components/zlecenia/ZleceniaReviews";
import { ZleceniaFeatureList } from "@/components/zlecenia/ZleceniaFeatureList";
import { ZleceniaVideo } from "@/components/zlecenia/ZleceniaVideo";
import { ZleceniaFaq } from "@/components/zlecenia/ZleceniaFaq";
import { ZleceniaTrackedLink } from "@/components/zlecenia/ZleceniaTrackedLink";
import {
  ArrowRightIcon,
  CalendarIcon,
  PhoneIcon,
  ShieldCheckIcon,
  StepsWaveConnector,
} from "@/components/zlecenia/ZleceniaIcons";

export const metadata: Metadata = {
  title: "Zlecenia z Google - 990 zł miesięcznie",
  description:
    "Więcej zleceń z Google dla firm budowlanych: strona, wizytówka i opinie za 990 zł miesięcznie.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaMainPage() {
  const m = ZLECENIA_COPY.main;
  const hasPhone = PHONE.trim().length > 0;

  return (
    <>
      <header className="zlecenia-header">
        <div className="zlecenia-header__inner">
          <ZleceniaLogo />
          <ZleceniaTrackedLink
            href="/zlecenia-z-google/rozmowa"
            event="zlecenia_cta_rozmowa"
            strona="/zlecenia-z-google"
            miejsce="naglowek"
            className="zlecenia-header-cta"
          >
            {m.headerCta}
          </ZleceniaTrackedLink>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section
          className="zlecenia-hero-dots"
          style={{ padding: "32px 20px 56px" }}
        >
          <div
            style={{
              maxWidth: "1000px",
              margin: "0 auto",
              textAlign: "center",
            }}
          >
            <h1
              style={{
                fontSize: "clamp(28px, 3.8vw, 48px)",
                fontWeight: 800,
                lineHeight: 1.12,
                maxWidth: "980px",
                margin: "0 auto",
              }}
            >
              {m.h1Before}
              <span
                style={{
                  display: "block",
                  marginTop: "6px",
                  fontStyle: "italic",
                  color: "#E8500E",
                  fontSize: "1em",
                }}
              >
                {m.h1Accent}
              </span>
            </h1>

            <div style={{ marginTop: "28px", maxWidth: "720px", marginLeft: "auto", marginRight: "auto" }}>
              <ZleceniaVideo variant="main" strona="/zlecenia-z-google" />
            </div>

            <p
              style={{
                fontWeight: 700,
                fontSize: "clamp(18px, 2.2vw, 21px)",
                lineHeight: 1.45,
                maxWidth: "560px",
                margin: "24px auto 0",
                color: "#0F0F0F",
              }}
            >
              <span
                style={{
                  textDecoration: "underline",
                  textUnderlineOffset: "4px",
                }}
              >
                {m.step1Prefix}
              </span>
              {m.step1Text}
            </p>

            <div style={{ marginTop: "24px" }}>
              <ZleceniaTrackedLink
                href="/zlecenia-z-google/rozmowa"
                event="zlecenia_cta_rozmowa"
                strona="/zlecenia-z-google"
                miejsce="hero"
                className="cta cta-pulse zlecenia-cta-tall"
                style={{ maxWidth: "460px", width: "100%" }}
              >
                <span>{m.heroCta}</span>
                <ArrowRightIcon size={22} />
              </ZleceniaTrackedLink>
            </div>

            <p
              style={{
                margin: "14px 0 0",
                fontSize: "15px",
                color: "#52525B",
              }}
            >
              {m.heroSub}
            </p>

            <div style={{ marginTop: "40px" }}>
              <ZleceniaReviews />
            </div>
          </div>
        </section>

        {/* CENA */}
        <section
          id="cena"
          style={{
            backgroundColor: "#F7F7F8",
            padding: "72px 20px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(32px, 4.4vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.12,
            }}
          >
            {m.priceHeading}
          </h2>

          <div className="zlecenia-price-card">
            <div className="zlecenia-price-left">
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "22px",
                  lineHeight: 1.25,
                  color: "#0F0F0F",
                }}
              >
                {ZLECENIA_COPY.offerName}
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "baseline",
                  flexWrap: "wrap",
                  gap: "8px",
                  marginTop: "12px",
                }}
              >
                <span
                  style={{
                    fontWeight: 800,
                    fontSize: "68px",
                    lineHeight: 1.02,
                    letterSpacing: "-0.03em",
                    color: "#0F0F0F",
                  }}
                >
                  {ZLECENIA_COPY.pricePerMonth}
                </span>
                <span
                  style={{
                    fontWeight: 600,
                    fontSize: "18px",
                    color: "#52525B",
                  }}
                >
                  {ZLECENIA_COPY.perMonthSuffix}
                </span>
              </div>

              <p
                style={{
                  margin: "12px 0 0",
                  fontSize: "16px",
                  color: "#52525B",
                }}
              >
                {m.priceSub}
              </p>

              <div style={{ marginTop: "24px" }}>
                <ZleceniaTrackedLink
                  href="/zlecenia-z-google/rozmowa"
                  event="zlecenia_cta_rozmowa"
                  strona="/zlecenia-z-google"
                  miejsce="cena"
                  className="cta zlecenia-cta-tall"
                  style={{ width: "100%" }}
                >
                  <span>{m.priceCta}</span>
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
                  <span>{m.priceShield}</span>
                </span>
              </div>
            </div>

            <div className="zlecenia-price-right">
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "14px",
                  letterSpacing: "0.1em",
                  color: "#52525B",
                }}
              >
                {m.includedLabel}
              </div>

              <ZleceniaFeatureList variant="main" />
            </div>
          </div>

          <div style={{ marginTop: "24px" }}>
            <ZleceniaTrackedLink
              href="/zlecenia-z-google/start"
              event="zlecenia_cta_start"
              strona="/zlecenia-z-google"
              miejsce="cena-link"
              style={{
                display: "inline-flex",
                alignItems: "center",
                minHeight: "44px",
                fontSize: "15px",
                fontWeight: 600,
                color: "#52525B",
                textDecoration: "underline",
                textUnderlineOffset: "4px",
              }}
            >
              {m.directStartLink}
            </ZleceniaTrackedLink>
          </div>
        </section>

        {/* JAK WYGLADA WSPOLPRACA */}
        <section
          style={{
            maxWidth: "1040px",
            margin: "0 auto",
            padding: "80px 20px",
            textAlign: "center",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(32px, 4.4vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.12,
            }}
          >
            {m.stepsHeading}
          </h2>

          <div className="zlecenia-steps-wrap">
            <StepsWaveConnector className="zlecenia-steps-waves" />
            <div className="zlecenia-steps-grid">
              {STEPS.map((step) => (
                <div key={step.n} className="zlecenia-step-card">
                  <div className="zlecenia-step-circle">{step.n}</div>
                  <h3
                    style={{
                      fontSize: "22px",
                      fontWeight: 800,
                      lineHeight: 1.25,
                      marginTop: "18px",
                    }}
                  >
                    {step.title}
                  </h3>
                  <div
                    style={{
                      fontWeight: 700,
                      fontSize: "15px",
                      color: "#E8500E",
                      marginTop: "4px",
                    }}
                  >
                    {step.time}
                  </div>
                  <p
                    style={{
                      margin: "10px 0 0",
                      color: "#52525B",
                      fontSize: "16px",
                      lineHeight: 1.55,
                    }}
                  >
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PYTANIA */}
        <section
          style={{
            maxWidth: "760px",
            margin: "0 auto",
            padding: "0 20px 80px",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(32px, 4.4vw, 48px)",
              fontWeight: 800,
              lineHeight: 1.12,
              textAlign: "center",
            }}
          >
            {m.faqHeading}
          </h2>

          <ZleceniaFaq />
        </section>

        {/* KONCOWE WEZWANIE */}
        <section
          style={{
            backgroundColor: "#F7F7F8",
            padding: "72px 20px",
            textAlign: "center",
          }}
        >
          <div style={{ maxWidth: "680px", margin: "0 auto" }}>
            <div
              style={{
                width: "88px",
                height: "88px",
                borderRadius: "9999px",
                border: "3px solid #FFFFFF",
                boxShadow: "0 8px 24px rgba(15, 15, 15, 0.14)",
                overflow: "hidden",
                margin: "0 auto",
              }}
            >
              <Image
                src="/szymon-portret.webp"
                alt="Szymon Jurkun"
                width={88}
                height={88}
                loading="eager"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  objectPosition: "50% 20%",
                  display: "block",
                }}
              />
            </div>

            <h2
              style={{
                fontSize: "clamp(30px, 4.2vw, 44px)",
                fontWeight: 800,
                lineHeight: 1.14,
                marginTop: "20px",
              }}
            >
              {m.finalHeading}
            </h2>

            <p
              style={{
                color: "#52525B",
                maxWidth: "480px",
                margin: "14px auto 0",
              }}
            >
              {m.finalText}
            </p>

            <div style={{ marginTop: "26px" }}>
              <ZleceniaTrackedLink
                href="/zlecenia-z-google/rozmowa"
                event="zlecenia_cta_rozmowa"
                strona="/zlecenia-z-google"
                miejsce="koniec"
                className="cta"
                style={{ maxWidth: "420px", width: "100%" }}
              >
                <span>{m.finalCta}</span>
                <ArrowRightIcon size={22} />
              </ZleceniaTrackedLink>
            </div>
          </div>
        </section>
      </main>

      <ZleceniaFooter withMobileBarPadding />

      {/* Sticky mobile bar (<= 700px) */}
      <div className="zlecenia-mobile-bar">
        {hasPhone ? (
          <a
            href={`tel:${PHONE}`}
            className="zlecenia-mobile-bar__call"
            aria-label={`${m.mobileCall} ${PHONE_DISPLAY}`}
            title={PHONE_DISPLAY}
          >
            <PhoneIcon size={20} />
            <span>{m.mobileCall}</span>
          </a>
        ) : null}
        <ZleceniaTrackedLink
          href="/zlecenia-z-google/rozmowa"
          event="zlecenia_cta_rozmowa"
          strona="/zlecenia-z-google"
          miejsce="pasek-mobilny"
          className="cta zlecenia-mobile-bar__book"
          style={hasPhone ? undefined : { flex: "1 1 100%" }}
        >
          <CalendarIcon size={20} />
          <span>{m.mobileBook}</span>
        </ZleceniaTrackedLink>
      </div>
    </>
  );
}
