import type { Metadata } from "next";
import { START_STEPS, ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { isWarunkiReady } from "@/lib/zlecenia-terms";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";
import { ZleceniaStartForm } from "@/components/zlecenia/ZleceniaStartForm";
import { ZleceniaTrackedLink } from "@/components/zlecenia/ZleceniaTrackedLink";
import {
  ArrowRightIcon,
  CheckIcon,
  ShieldCheckIcon,
  StepsWaveConnector,
} from "@/components/zlecenia/ZleceniaIcons";

export const metadata: Metadata = {
  title: "Zacznij teraz - Zlecenia z Google",
  description:
    "Zapisz firmę do programu Zlecenia z Google - 990 zł miesięcznie, 0 zł na start, 30 dni wypowiedzenia.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaStartPage() {
  const termsReady = isWarunkiReady();
  const s = ZLECENIA_COPY.start;

  return (
    <>
      <main
        style={{
          maxWidth: "600px",
          margin: "0 auto",
          padding: "22px 20px 64px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ZleceniaLogo />
        </div>

        <p
          style={{
            margin: "28px 0 0",
            fontWeight: 600,
            color: "#52525B",
          }}
        >
          {ZLECENIA_COPY.offerName}
        </p>

        <h1
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: "10px",
            marginTop: "6px",
          }}
        >
          <span
            style={{
              fontWeight: 800,
              fontSize: "clamp(56px, 9vw, 76px)",
              lineHeight: 1.02,
              letterSpacing: "-0.03em",
            }}
          >
            {ZLECENIA_COPY.pricePerMonth}
          </span>
          <span
            style={{
              fontWeight: 600,
              fontSize: "20px",
              color: "#52525B",
            }}
          >
            {ZLECENIA_COPY.perMonthSuffix}
          </span>
        </h1>

        <ul
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "10px 18px",
            listStyle: "none",
            margin: "16px 0 0",
            padding: 0,
          }}
        >
          {s.perks.map((perk) => (
            <li
              key={perk}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                fontWeight: 600,
                fontSize: "15px",
                color: "#0F0F0F",
              }}
            >
              <span
                style={{
                  color: "#E8500E",
                  display: "inline-flex",
                  alignItems: "center",
                }}
                aria-hidden="true"
              >
                <CheckIcon size={15} />
              </span>
              <span>{perk}</span>
            </li>
          ))}
        </ul>

        <ZleceniaStartForm termsReady={termsReady} />

        <div
          style={{
            marginTop: "16px",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <span className="zlecenia-shield">
            <ShieldCheckIcon size={20} />
            <span>{s.shieldText}</span>
          </span>
        </div>

        <p
          style={{
            margin: "10px 0 0",
            fontSize: "13px",
            color: "#71717A",
          }}
        >
          {s.paymentNote}
        </p>

        <div className="zlecenia-start-steps-wrap">
          <StepsWaveConnector className="zlecenia-start-steps-waves" />
          <div className="zlecenia-start-steps-grid">
            {START_STEPS.map((step) => (
              <div key={step.n} style={{ textAlign: "center" }}>
                <div className="zlecenia-start-step-circle">{step.n}</div>
                <div
                  style={{
                    fontWeight: 700,
                    fontSize: "16px",
                    lineHeight: 1.25,
                    marginTop: "12px",
                    color: "#0F0F0F",
                  }}
                >
                  {step.title}
                </div>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: "14px",
                    color: "#E8500E",
                    marginTop: "3px",
                  }}
                >
                  {step.time}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p
          style={{
            fontSize: "16px",
            color: "#3F3F46",
            maxWidth: "480px",
            margin: "36px auto 0",
            lineHeight: 1.6,
          }}
        >
          <strong style={{ color: "#0F0F0F" }}>{s.quickWinPrefix}</strong>
          {s.quickWinText}
        </p>

        <div style={{ marginTop: "32px" }}>
          <p
            style={{
              margin: "0 0 12px",
              fontWeight: 600,
              color: "#52525B",
            }}
          >
            {s.preferTalk}
          </p>
          <ZleceniaTrackedLink
            href="/zlecenia-z-google/rozmowa"
            event="zlecenia_cta_rozmowa"
            strona="/zlecenia-z-google/start"
            miejsce="start-rozmowa"
            className="zlecenia-btn-secondary"
          >
            <span>{s.preferTalkCta}</span>
            <ArrowRightIcon size={20} />
          </ZleceniaTrackedLink>
        </div>
      </main>

      <ZleceniaFooter withTopBorder />
    </>
  );
}
