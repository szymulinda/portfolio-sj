"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { fraunces } from "@/lib/fonts";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";

/**
 * Compact top bar for the budowlane landing.
 * Appears once the logo header has left the viewport
 * (sentinel before .budowlane-site-header), and hides while #formularz is on screen.
 */
export default function StickyMobileCta() {
  const [navPast, setNavPast] = useState(false);
  const [formInView, setFormInView] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);

  const visible = navPast && !formInView;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduceMotion(mq.matches);
    const onChange = () => setReduceMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    const header =
      document.querySelector(".budowlane-site-header") ||
      document.querySelector(".site-header");
    const form = document.getElementById("formularz");
    if (!header || !form) return;

    const sentinel = document.createElement("div");
    sentinel.setAttribute("data-budowlane-nav-sentinel", "");
    sentinel.setAttribute("aria-hidden", "true");
    sentinel.style.cssText =
      "position:relative;width:1px;height:1px;margin:0;padding:0;overflow:hidden;pointer-events:none;";
    header.parentElement?.insertBefore(sentinel, header);

    const navObserver = new IntersectionObserver(
      ([entry]) => {
        setNavPast(!entry.isIntersecting);
      },
      { threshold: 0 }
    );
    navObserver.observe(sentinel);

    const formObserver = new IntersectionObserver(
      ([entry]) => {
        setFormInView(entry.isIntersecting);
      },
      { threshold: 0.12 }
    );
    formObserver.observe(form);

    return () => {
      navObserver.disconnect();
      formObserver.disconnect();
      sentinel.remove();
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("budowlane-sticky-top-active", visible);
    return () => {
      document.documentElement.classList.remove("budowlane-sticky-top-active");
    };
  }, [visible]);

  return (
    <div
      className={`budowlane-sticky-top ${visible ? "is-visible" : ""} ${
        reduceMotion ? "no-motion" : ""
      }`}
      role="banner"
      aria-hidden={!visible}
    >
      <div className="budowlane-sticky-top__inner page-wrap">
        <Link
          href="#budowlane-hero"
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
            onClick={() => trackBudowlane("telefon", { miejsce: "pasek" })}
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
          >
            Sprawdź firmę
          </a>
        </div>
      </div>
    </div>
  );
}
