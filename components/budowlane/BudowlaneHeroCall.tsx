"use client";

import { PHONE_TEL, stronyBudowlane as c } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";

export default function BudowlaneHeroCall({ className = "" }: { className?: string }) {
  return (
    <div className={`budowlane-hero-call ${className}`.trim()}>
      <div className="budowlane-hero-call__row">
        <a
          href={`tel:${PHONE_TEL}`}
          className="budowlane-hero-call__btn btn-primary bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-hover)]"
          onClick={() => trackBudowlane("telefon", { miejsce: "hero" })}
        >
          <svg
            className="budowlane-hero-call__icon"
            viewBox="0 0 24 24"
            aria-hidden
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
          >
            <path d="M6.5 4.5h3l1.5 4-2 1.2a12 12 0 0 0 5.3 5.3l1.2-2 4 1.5v3A2 2 0 0 1 17.5 19.5 13.5 13.5 0 0 1 4.5 6.5a2 2 0 0 1 2-2Z" />
          </svg>
          <span>Zadzwoń: 693 720 677</span>
        </a>
        <p className="budowlane-hero-call__aside">
          <span>{c.heroTalk}</span>
          <span>{c.heroTalkAside}</span>
        </p>
      </div>
    </div>
  );
}
