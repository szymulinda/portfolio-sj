"use client";

import { useReducedMotion } from "motion/react";
import Reveal from "@/components/Reveal";

type GoogleMapsMockProps = {
  companyName?: string;
};

export default function GoogleMapsMock({
  companyName = "Twoja Firma Budowlana",
}: GoogleMapsMockProps) {
  const reduceMotion = useReducedMotion();

  return (
    <Reveal className="budowlane-maps-mock-wrap" y={28}>
      <p className="budowlane-maps-caption">
        Przykład - tak wygląda firma w wynikach mapy
      </p>
      <article
        className={`budowlane-maps-mock ${reduceMotion ? "no-motion" : ""}`}
        aria-label="Przykładowy wygląd wizytówki w mapie"
      >
        <div className="budowlane-maps-mock__pin" aria-hidden>
          <span />
        </div>
        <div className="budowlane-maps-mock__body">
          <h3 className="budowlane-maps-mock__name">{companyName}</h3>
          <p className="budowlane-maps-mock__stars" aria-hidden>
            <span>★★★★★</span>
            <span className="budowlane-maps-mock__stars-note">ilustracja</span>
          </p>
          <p className="budowlane-maps-mock__meta">Usługi budowlane · Twoje miasto</p>
          <div className="budowlane-maps-mock__actions">
            <button type="button" className="budowlane-maps-mock__call" tabIndex={-1}>
              Zadzwoń
            </button>
            <button type="button" className="budowlane-maps-mock__route" tabIndex={-1}>
              Trasa
            </button>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
