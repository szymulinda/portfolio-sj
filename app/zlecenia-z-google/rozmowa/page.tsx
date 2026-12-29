import type { Metadata } from "next";
import { Suspense } from "react";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";
import {
  ZleceniaBooking,
  ZleceniaBookingSkeleton,
} from "@/components/zlecenia/ZleceniaBooking";

export const metadata: Metadata = {
  title: "Umów bezpłatną rozmowę - Zlecenia z Google",
  description:
    "Wybierz termin 15-minutowej rozmowy na WhatsAppie. Sprawdzę Twoją firmę w Google na żywo.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaRozmowaPage() {
  const r = ZLECENIA_COPY.rozmowa;

  return (
    <div
      className="zlecenia-root--rozmowa"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <main
        style={{
          width: "100%",
          maxWidth: "760px",
          margin: "0 auto",
          padding: "22px 16px 56px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ZleceniaLogo />
        </div>

        <h1
          style={{
            fontSize: "clamp(30px, 5vw, 52px)",
            fontWeight: 800,
            lineHeight: 1.12,
            marginTop: "22px",
          }}
        >
          {r.heading}
        </h1>

        <p
          style={{
            margin: "12px auto 0",
            fontSize: "18px",
            color: "#52525B",
            maxWidth: "560px",
          }}
        >
          {r.subtitle}
        </p>

        <Suspense fallback={<ZleceniaBookingSkeleton />}>
          <ZleceniaBooking />
        </Suspense>
      </main>

      <ZleceniaFooter rozmowaStyle />
    </div>
  );
}
