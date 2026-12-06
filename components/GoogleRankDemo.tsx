"use client";

import { useEffect, useRef, useState } from "react";
import {
  type RankDemoPhrase,
  getBudowlaneProofCaption,
  stronyBudowlane,
} from "@/lib/pages/strony-budowlane";
import CountUp from "@/components/budowlane/CountUp";

type Phase = "typing" | "results" | "badge" | "hold";

const PHRASE_MS = 4000;
const TYPE_MS = 1600;
const RESULTS_AT = 1800;
const BADGE_AT = 2600;
const HOLD_AT = 3200;

function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const onChange = () => setReduced(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return reduced;
}

function SkeletonRow() {
  return (
    <div className="grd-skeleton" aria-hidden>
      <span className="grd-skeleton__line grd-skeleton__line--title" />
      <span className="grd-skeleton__line grd-skeleton__line--url" />
      <span className="grd-skeleton__line grd-skeleton__line--snip" />
    </div>
  );
}

function AtbResult({
  phrase,
  showAtb,
  showBadge,
}: {
  phrase: RankDemoPhrase;
  showAtb: boolean;
  showBadge: boolean;
}) {
  return (
    <li className={`grd-result grd-result--atb ${showAtb ? "is-visible" : ""}`}>
      <div className="grd-result__head">
        <div className="grd-result__copy">
          <p className="grd-result__title">{phrase.resultTitle}</p>
          <p className="grd-result__url">{phrase.resultUrl}</p>
        </div>
        {showBadge ? (
          <span className="grd-badge" aria-hidden>
            {phrase.position}. miejsce
          </span>
        ) : null}
      </div>
    </li>
  );
}

function ResultRows({
  phrase,
  showAtb,
  showBadge,
}: {
  phrase: RankDemoPhrase;
  showAtb: boolean;
  showBadge: boolean;
}) {
  const slots: Array<"skeleton" | "above" | "atb"> = [
    "skeleton",
    "skeleton",
    "skeleton",
  ];
  const atbIndex = phrase.position - 1;
  slots[atbIndex] = "atb";
  if (phrase.position === 2 && phrase.aboveLabel) {
    slots[0] = "above";
  }

  return (
    <ul className="grd-results" aria-hidden>
      {slots.map((kind, index) => {
        if (kind === "above") {
          return (
            <li key={`above-${index}`} className="grd-result grd-result--filler">
              <p className="grd-result__title">{phrase.aboveLabel}</p>
              <p className="grd-result__url">olx.pl</p>
            </li>
          );
        }
        if (kind === "atb") {
          return (
            <AtbResult
              key="atb"
              phrase={phrase}
              showAtb={showAtb}
              showBadge={showBadge}
            />
          );
        }
        return (
          <li key={`sk-${index}`} className="grd-result grd-result--skeleton">
            <SkeletonRow />
          </li>
        );
      })}
    </ul>
  );
}

export default function GoogleRankDemo() {
  const phrases = stronyBudowlane.rankDemo;
  const reduceMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [typed, setTyped] = useState(reduceMotion ? phrases[0].query : "");
  const [phase, setPhase] = useState<Phase>(reduceMotion ? "badge" : "typing");
  const [loopPaused, setLoopPaused] = useState(false);
  const [badgeVisible, setBadgeVisible] = useState(reduceMotion);

  const phrase = phrases[phraseIndex];

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reduceMotion) {
      setTyped(phrase.query);
      setPhase("badge");
      setBadgeVisible(true);
      return;
    }
    if (!inView || loopPaused) return;

    let cancelled = false;
    let typeTimer = 0;

    setTyped("");
    setPhase("typing");
    setBadgeVisible(false);

    const query = phrase.query;
    const charDelay = Math.max(28, TYPE_MS / Math.max(query.length, 1));
    let i = 0;
    typeTimer = window.setInterval(() => {
      if (cancelled) return;
      i += 1;
      setTyped(query.slice(0, i));
      if (i >= query.length) window.clearInterval(typeTimer);
    }, charDelay);

    const resultsTimer = window.setTimeout(() => {
      if (!cancelled) setPhase("results");
    }, RESULTS_AT);

    const badgeTimer = window.setTimeout(() => {
      if (cancelled) return;
      setPhase("badge");
      setBadgeVisible(true);
    }, BADGE_AT);

    const holdTimer = window.setTimeout(() => {
      if (!cancelled) setPhase("hold");
    }, HOLD_AT);

    const advanceTimer = window.setTimeout(() => {
      if (cancelled) return;
      setPhraseIndex((current) => (current + 1) % phrases.length);
    }, PHRASE_MS);

    return () => {
      cancelled = true;
      window.clearInterval(typeTimer);
      window.clearTimeout(resultsTimer);
      window.clearTimeout(badgeTimer);
      window.clearTimeout(holdTimer);
      window.clearTimeout(advanceTimer);
    };
  }, [phrase, phraseIndex, inView, loopPaused, reduceMotion, phrases.length]);

  function selectPhrase(index: number) {
    setLoopPaused(true);
    setPhraseIndex(index);
    setTyped(phrases[index].query);
    setPhase("badge");
    setBadgeVisible(true);
  }

  const liveMessage = `${phrase.query}: ${phrase.position}. miejsce`;

  if (reduceMotion) {
    return (
      <div ref={rootRef} className="grd">
        <div className="grd-layout">
          <div
            className="grd-demo grd-demo--static"
            aria-label="Pozycje ATB-BUD w wynikach wyszukiwania"
          >
            <ul className="grd-static-list">
              {phrases.map((item) => (
                <li key={item.query} className="grd-static-item">
                  <div className="grd-result__head">
                    <div className="grd-result__copy">
                      <p className="grd-static-query">{item.query}</p>
                      <p className="grd-static-result">
                        {item.resultTitle} · {item.resultUrl}
                      </p>
                    </div>
                    <span className="grd-badge grd-badge--static">
                      {item.position}. miejsce
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <ul className="grd-proof-badges">
            {stronyBudowlane.proofBadges.map((badge) => (
              <li key={badge.title} className="grd-proof-badge is-static">
                {"count" in badge && badge.count != null ? (
                  <p className="grd-proof-badge__metric">
                    {badge.count}
                    {badge.countSuffix ?? ""}
                  </p>
                ) : null}
                <p className="grd-proof-badge__title">{badge.title}</p>
                <p className="grd-proof-badge__detail">{badge.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <p className="grd-caption">{getBudowlaneProofCaption()}</p>
      </div>
    );
  }

  return (
    <div ref={rootRef} className="grd">
      <div className="grd-layout">
        <div
          className="grd-demo"
          aria-label="Demonstracja pozycji ATB-BUD w wynikach wyszukiwania"
        >
          <div className="grd-search">
            <span className="grd-search__icon" aria-hidden>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
            </span>
            <span className="grd-search__text" aria-hidden>
              {typed}
              {phase === "typing" ? (
                <span className="grd-search__caret" aria-hidden />
              ) : null}
            </span>
          </div>

          <ResultRows
            phrase={phrase}
            showAtb={phase !== "typing"}
            showBadge={badgeVisible}
          />

          <div className="grd-tabs" role="tablist" aria-label="Fraza wyszukiwania">
            {phrases.map((item, index) => (
              <button
                key={item.query}
                type="button"
                role="tab"
                aria-selected={index === phraseIndex}
                className={`grd-tab ${index === phraseIndex ? "is-active" : ""}`}
                onClick={() => selectPhrase(index)}
              >
                <span className="grd-tab__dot" aria-hidden />
                <span className="sr-only">{item.query}</span>
              </button>
            ))}
          </div>
          <p className="grd-tab-label" aria-hidden>
            {phrase.query}
          </p>
        </div>

        <ul className="grd-proof-badges">
          {stronyBudowlane.proofBadges.map((badge, index) => (
            <li
              key={badge.title}
              className={`grd-proof-badge ${reduceMotion ? "is-static" : ""}`}
              style={
                reduceMotion
                  ? undefined
                  : { animationDelay: `${400 + index * 220}ms` }
              }
            >
              {"count" in badge && badge.count != null ? (
                <p className="grd-proof-badge__metric">
                  <CountUp value={badge.count} />
                  {badge.countSuffix ?? ""}
                </p>
              ) : null}
              <p className="grd-proof-badge__title">{badge.title}</p>
              <p className="grd-proof-badge__detail">{badge.detail}</p>
            </li>
          ))}
        </ul>
      </div>

      <p className="grd-caption">{getBudowlaneProofCaption()}</p>
      <p className="sr-only" aria-live="polite">
        {inView ? liveMessage : ""}
      </p>
    </div>
  );
}
