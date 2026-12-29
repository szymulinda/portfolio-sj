import type { Metadata } from "next";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";
import { CheckIcon } from "@/components/zlecenia/ZleceniaIcons";

export const metadata: Metadata = {
  title: "Dziękuję, płatność przyjęta - Zlecenia z Google",
  description: "Płatność przyjęta. Napiszę do Ciebie na WhatsAppie w ciągu 24 godzin.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaDziekujePage() {
  const d = ZLECENIA_COPY.dziekuje;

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
            fontSize: "clamp(28px, 4.5vw, 42px)",
            fontWeight: 800,
            lineHeight: 1.15,
            marginTop: "24px",
          }}
        >
          {d.heading}
        </h1>

        <p
          style={{
            margin: "18px auto 0",
            maxWidth: "480px",
            fontSize: "18px",
            lineHeight: 1.6,
            color: "#52525B",
          }}
        >
          {d.text}
        </p>
      </main>

      <ZleceniaFooter withTopBorder />
    </div>
  );
}
