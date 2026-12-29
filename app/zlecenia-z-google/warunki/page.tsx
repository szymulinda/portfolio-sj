import type { Metadata } from "next";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { readWarunkiContent } from "@/lib/zlecenia-terms";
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

function renderMarkdownBlocks(markdown: string) {
  const blocks = markdown
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean);

  return blocks.map((block, idx) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={idx}
          style={{
            fontSize: "24px",
            fontWeight: 800,
            lineHeight: 1.25,
            marginTop: "32px",
          }}
        >
          {block.slice(3)}
        </h2>
      );
    }

    if (block.startsWith("# ")) {
      return (
        <h2
          key={idx}
          style={{
            fontSize: "28px",
            fontWeight: 800,
            lineHeight: 1.2,
            marginTop: "32px",
          }}
        >
          {block.slice(2)}
        </h2>
      );
    }

    const lines = block.split("\n").map((l) => l.trim());
    if (lines.every((line) => line.startsWith("- "))) {
      return (
        <ul
          key={idx}
          style={{
            margin: "16px 0 0",
            paddingLeft: "22px",
            color: "#3F3F46",
          }}
        >
          {lines.map((line, lineIdx) => (
            <li key={lineIdx} style={{ marginTop: "6px" }}>
              {line.slice(2)}
            </li>
          ))}
        </ul>
      );
    }

    return (
      <p
        key={idx}
        style={{
          margin: "18px 0 0",
          color: "#3F3F46",
          whiteSpace: "pre-line",
        }}
      >
        {block}
      </p>
    );
  });
}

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

        <div style={{ marginTop: "24px" }}>{renderMarkdownBlocks(content)}</div>
      </main>

      <ZleceniaFooter withTopBorder />
    </div>
  );
}
