"use client";

import { useEffect, useState, type MouseEvent } from "react";
import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";

/** Top bar after the article header leaves the viewport (same actions as landing). */
export default function BlogStickyBar() {
  const [visible, setVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  function scrollToForm(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById("formularz")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const header = document.querySelector("[data-blog-header]");
    if (!header) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show only after the whole article header has left the top of the viewport
        setVisible(entry.boundingClientRect.bottom < 8);
      },
      { threshold: [0, 0.01, 1] }
    );
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("blog-sticky-active", visible);
    return () => document.documentElement.classList.remove("blog-sticky-active");
  }, [visible]);

  return (
    <div
      className={`budowlane-sticky-top blog-sticky ${visible ? "is-visible" : ""} ${
        reduceMotion ? "no-motion" : ""
      }`}
      role="banner"
      aria-hidden={!visible}
    >
      <div className="budowlane-sticky-top__inner page-wrap">
        <Link
          href="/"
          className={`budowlane-sticky-top__logo ${fraunces.className}`}
          tabIndex={visible ? 0 : -1}
        >
          szymon <span>jurkun</span>
        </Link>
        <div className="budowlane-sticky-top__actions">
          <a
            href={`tel:${PHONE_TEL}`}
            className="budowlane-sticky-top__call"
            aria-label={`Zadzwoń: ${PHONE_DISPLAY}`}
            tabIndex={visible ? 0 : -1}
            onClick={() => trackBudowlane("telefon", { miejsce: "blog-pasek" })}
          >
            <svg
              className="budowlane-sticky-top__phone-icon"
              viewBox="0 0 24 24"
              aria-hidden
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
            >
              <path d="M6.5 4.5h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3A2 2 0 0 1 17.5 19.5 13.5 13.5 0 0 1 4.5 6.5a2 2 0 0 1 2-2Z" />
            </svg>
            <span className="budowlane-sticky-top__call-label">Zadzwoń</span>
          </a>
          <a
            href="#formularz"
            className="budowlane-sticky-top__check"
            tabIndex={visible ? 0 : -1}
            onClick={scrollToForm}
          >
            Sprawdź firmę
          </a>
        </div>
      </div>
    </div>
  );
}
