"use client";

import { TRADES, useBudowlaneForm } from "@/components/budowlane/BudowlaneFormContext";

export default function BudowlaneHeroStart() {
  const { trade, selectTrade } = useBudowlaneForm();

  return (
    <div className="budowlane-hero-card">
      <h2 className="budowlane-hero-card__title">
        Bezpłatne sprawdzenie Twojej firmy w Google
      </h2>

      <div className="budowlane-hero-card__progress" aria-label="Krok 1 z 3">
        <span className="budowlane-hero-card__progress-label">Krok 1 z 3</span>
        <div className="budowlane-hero-card__segments" aria-hidden>
          <span className="is-active" />
          <span />
          <span />
        </div>
      </div>

      <p className="budowlane-hero-card__question">Czym się zajmujesz?</p>

      <div
        className="budowlane-tiles budowlane-tiles--hero"
        role="radiogroup"
        aria-label="Czym się zajmujesz"
      >
        {TRADES.map((option) => (
          <button
            key={option}
            type="button"
            role="radio"
            aria-checked={trade === option}
            className={`budowlane-tile budowlane-tile--hero ${trade === option ? "is-selected" : ""}`}
            onClick={() => selectTrade(option, "hero")}
          >
            {option}
          </button>
        ))}
      </div>

      <p className="budowlane-hero-card__note">
        Oddzwonię w ciągu godziny (pn-czw).
      </p>
    </div>
  );
}
