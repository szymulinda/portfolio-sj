"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackBudowlane } from "@/lib/budowlane-analytics";

const UMAMI_SRC = "https://stats.szymonjurkun.pl/script.js";
const UMAMI_WEBSITE_ID = "9bd0cd9a-dcd3-47a0-b3f5-19671db6f341";

/**
 * Umami (własna instancja, bez cookies) + zdarzenia wspólne dla całej strony:
 * przewinięcie 50/90%, przejście do formularza, mail, linki zewnętrzne.
 * Telefony i formularze śledzą same komponenty (trackBudowlane). Bez danych osobowych.
 */
export default function Analytics() {
  const pathname = usePathname() || "/";

  useEffect(() => {
    const marks: Record<number, boolean> = { 50: false, 90: false };
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const pct = (window.scrollY / max) * 100;
      for (const mark of [50, 90]) {
        if (!marks[mark] && pct >= mark) {
          marks[mark] = true;
          trackBudowlane("przewiniecie", { procent: mark, strona: pathname });
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as HTMLElement | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link || link.hasAttribute("data-umami-event")) return;
      const href = link.getAttribute("href") || "";
      const strona = window.location.pathname;
      const tekst = (link.textContent || "").trim().slice(0, 40);

      if (href.includes("#formularz")) {
        trackBudowlane("cta-formularz", { strona, tekst });
        return;
      }
      if (href.startsWith("mailto:")) {
        trackBudowlane("mail", { strona });
        return;
      }
      if (/^https?:\/\//i.test(href)) {
        try {
          const host = new URL(href).hostname.replace(/^www\./, "");
          if (host && host !== window.location.hostname.replace(/^www\./, "")) {
            trackBudowlane("link-zewnetrzny", { host, strona });
          }
        } catch {
          // ignore malformed URLs
        }
      }
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <Script
      src={UMAMI_SRC}
      data-website-id={UMAMI_WEBSITE_ID}
      data-domains="szymonjurkun.pl"
      strategy="afterInteractive"
    />
  );
}
