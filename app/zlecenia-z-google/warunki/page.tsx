import type { Metadata } from "next";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { readWarunkiContent } from "@/lib/zlecenia-terms";
import { renderWarunkiMarkdown } from "@/lib/zlecenia-markdown";
import { ZleceniaLogo } from "@/components/zlecenia/ZleceniaLogo";
import { ZleceniaFooter } from "@/components/zlecenia/ZleceniaFooter";

export const metadata: Metadata = {
  title: "Warunki usługi - Zlecenia z Google",
  description: "Warunki usługi Zlecenia z Google.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaWarunkiPage() {
  const content = readWarunkiContent();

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
          maxWidth: "720px",
          margin: "0 auto",
          padding: "32px 20px 72px",
          textAlign: "left",
        }}
      >
        <div>
          <ZleceniaLogo />
        </div>

        <h1
          style={{
            fontSize: "clamp(28px, 4.5vw, 42px)",
            fontWeight: 800,
            lineHeight: 1.15,
            marginTop: "32px",
          }}
        >
          {ZLECENIA_COPY.warunki.heading}
        </h1>

        <div className="zlecenia-md" style={{ marginTop: "24px" }}>
          {renderWarunkiMarkdown(content)}
        </div>
      </main>

      <ZleceniaFooter withTopBorder />
    </div>
  );
}
