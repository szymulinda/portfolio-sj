import type { Metadata } from "next";
import { Suspense } from "react";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";
import { ZleceniaUmowioneSlot } from "@/components/zlecenia/ZleceniaUmowioneSlot";
import { CheckIcon } from "@/components/zlecenia/ZleceniaIcons";

export const metadata: Metadata = {
  title: "Rozmowa umówiona - Zlecenia z Google",
  description: "Gotowe. Potwierdzę termin na WhatsAppie. Do usłyszenia!",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaUmowionePage() {
  const u = ZLECENIA_COPY.umowione;

  return (
    <div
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
          maxWidth: "600px",
          margin: "0 auto",
          padding: "48px 20px 64px",
          textAlign: "center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "center" }}>
          <ZleceniaLogo />
        </div>

        <div
          style={{
            width: "64px",
            height: "64px",
            borderRadius: "9999px",
            backgroundColor: "#E8500E",
            color: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "40px auto 0",
            boxShadow: "0 10px 24px rgba(232, 80, 14, 0.28)",
          }}
          aria-hidden="true"
        >
          <CheckIcon size={28} />
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 4.5vw, 40px)",
            fontWeight: 800,
            lineHeight: 1.18,
            marginTop: "24px",
          }}
        >
          {u.heading}
        </h1>

        <Suspense fallback={null}>
          <ZleceniaUmowioneSlot />
        </Suspense>
      </main>

      <ZleceniaFooter withTopBorder />
    </div>
  );
}
