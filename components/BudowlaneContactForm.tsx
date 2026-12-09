"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { InlineLink } from "@/components/InlineLink";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";
import {
  TRADES,
  useBudowlaneForm,
} from "@/components/budowlane/BudowlaneFormContext";

type Status = "idle" | "sending" | "success" | "error";

const WEBSITE_OPTIONS = ["Tak", "Mam starą", "Nie mam"] as const;

export type BudowlaneFormZrodlo =
  | "landing"
  | "blog-srodek"
  | "blog-koniec"
  | "blog-lista";

type FieldErrors = {
  trade?: string;
  tradeOther?: string;
  city?: string;
  hasWebsite?: string;
  name?: string;
  phone?: string;
  consent?: string;
};

type BudowlaneContactFormProps = {
  zrodlo?: BudowlaneFormZrodlo;
  slug?: string;
  /** Tighter layout inside blog CTA cards. */
  embedded?: boolean;
};

export default function BudowlaneContactForm({
  zrodlo = "landing",
  slug,
  embedded = false,
}: BudowlaneContactFormProps = {}) {
  const formId = useId();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const {
    step,
    goToStep,
    trade,
    tradeOther,
    setTradeOther,
    selectTrade,
  } = useBudowlaneForm();
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [city, setCity] = useState("");
  const [hasWebsite, setHasWebsite] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [firmName, setFirmName] = useState("");
  const [consent, setConsent] = useState(false);
  const [botField, setBotField] = useState("");

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  function selectWebsite(value: string) {
    setHasWebsite(value);
    setErrors((prev) => ({ ...prev, hasWebsite: undefined }));
  }

  function validateStep(current: typeof step): boolean {
    const nextErrors: FieldErrors = {};
    if (current === 1) {
      if (!trade) nextErrors.trade = "Wybierz, czym się zajmujesz.";
      if (trade === "Inne" && tradeOther.trim().length < 3) {
        nextErrors.tradeOther = "Opisz krótko, czym się zajmujesz.";
      }
    }
    if (current === 2) {
      if (city.trim().length < 2) nextErrors.city = "Podaj miasto.";
      if (!hasWebsite) nextErrors.hasWebsite = "Wybierz jedną z opcji.";
    }
    if (current === 3) {
      if (name.trim().length < 2 || name.trim().length > 100) {
        nextErrors.name = "Podaj imię (2-100 znaków).";
      }
      if (phone.replace(/\D/g, "").length < 9) {
        nextErrors.phone = "Podaj numer telefonu.";
      }
      if (!consent) {
        nextErrors.consent = "Zaznacz zgodę, żebym mógł oddzwonić.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function onNext() {
    if (!validateStep(step)) {
      trackBudowlane("formularz-blad", { krok: step, miejsce: zrodlo });
      return;
    }
    if (step < 3) goToStep((step + 1) as 2 | 3);
  }

  function onBack() {
    if (step > 1) goToStep((step - 1) as 1 | 2);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validateStep(3)) {
      trackBudowlane("formularz-blad", { krok: 3, miejsce: zrodlo });
      return;
    }

    if (botField.trim()) {
      setStatus("success");
      return;
    }

    const tradeValue = trade === "Inne" ? `Inne: ${tradeOther.trim()}` : trade;
    const zrodloValue = slug ? `${zrodlo} · ${slug}` : zrodlo;

    setStatus("sending");

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "budowlane",
          "bot-field": "",
          name: name.trim(),
          phone: phone.trim(),
          firmName: firmName.trim(),
          city: city.trim(),
          trade: tradeValue,
          hasWebsite,
          zrodlo: zrodloValue,
          consent: "tak",
        }).toString(),
      });

      if (response.ok) {
        setStatus("success");
        trackBudowlane("formularz-wyslany", {
          miejsce: zrodlo,
          ...(slug ? { slug } : {}),
          branza: trade === "Inne" ? "inne" : trade,
          strona_www: hasWebsite,
          firma_podana: firmName.trim() ? "tak" : "nie",
        });
        return;
      }

      console.error("Form submit failed", { status: response.status });
      setStatus("error");
    } catch (error) {
      console.error("Form submit failed", {
        status: error instanceof Error ? error.name : "network",
      });
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="budowlane-form-success" role="status">
        <p className="lead">
          Dziękuję. Zadzwonię w ciągu godziny (pn-czw, w godzinach pracy)
        </p>
        <p className="mt-4">
          <a
            href={`tel:${PHONE_TEL}`}
            className="budowlane-form-success__phone"
            onClick={() => trackBudowlane("telefon", { miejsce: "formularz" })}
          >
            {PHONE_DISPLAY}
          </a>
        </p>
      </div>
    );
  }

  const fieldClass = (invalid?: boolean) =>
    `budowlane-field${invalid ? " is-invalid" : ""}`;
  const stepTitle =
    step === 1
      ? "Czym się zajmujesz?"
      : step === 2
        ? "Gdzie pracujesz?"
        : "Gdzie oddzwonić?";

  const tradeErrorId = `${formId}-trade-error`;
  const tradeOtherErrorId = `${formId}-trade-other-error`;
  const cityErrorId = `${formId}-city-error`;
  const websiteErrorId = `${formId}-website-error`;
  const nameErrorId = `${formId}-name-error`;
  const phoneErrorId = `${formId}-phone-error`;
  const consentErrorId = `${formId}-consent-error`;

  const showNext = (step === 1 && trade === "Inne") || step === 2;

  const tileGridClass = embedded
    ? "budowlane-tiles budowlane-tiles--hero"
    : "budowlane-tiles";
  const tileClass = (selected: boolean) =>
    embedded
      ? `budowlane-tile budowlane-tile--hero ${selected ? "is-selected" : ""}`
      : `budowlane-tile ${selected ? "is-selected" : ""}`;

  return (
    <form
      onSubmit={onSubmit}
      className={`budowlane-form relative max-w-2xl${embedded ? " budowlane-form--embedded" : " mt-8"}`}
      noValidate
    >
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Nie wypełniaj
          <input
            name="bot-field"
            tabIndex={-1}
            autoComplete="off"
            value={botField}
            onChange={(e) => setBotField(e.target.value)}
          />
        </label>
      </div>

      <div className="budowlane-form-progress">
        <p className="budowlane-form-progress__label">Krok {step} z 3</p>
        <div
          className="budowlane-form-progress__track"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={3}
          aria-valuenow={step}
          aria-label={`Krok ${step} z 3`}
        >
          <span style={{ width: `${(step / 3) * 100}%` }} />
        </div>
      </div>

      <h3 ref={headingRef} tabIndex={-1} className="budowlane-form-step-title">
        {stepTitle}
      </h3>

      {step === 1 ? (
        <fieldset className="mt-6 border-0 p-0">
          <legend className="sr-only">Wybierz branżę</legend>
          <div
            className={tileGridClass}
            role="radiogroup"
            aria-label="Czym się zajmujesz"
            aria-describedby={errors.trade ? tradeErrorId : undefined}
          >
            {TRADES.map((option) => (
              <button
                key={option}
                type="button"
                role="radio"
                aria-checked={trade === option}
                className={tileClass(trade === option)}
                onClick={() => {
                  setErrors((prev) => ({
                    ...prev,
                    trade: undefined,
                    tradeOther: undefined,
                  }));
                  selectTrade(option, "sekcja");
                }}
              >
                {option}
              </button>
            ))}
          </div>
          {errors.trade ? (
            <p id={tradeErrorId} className="budowlane-field-error" role="alert">
              {errors.trade}
            </p>
          ) : null}
          {trade === "Inne" ? (
            <label className="budowlane-form-field mt-6">
              <span className="label">Opisz krótko</span>
              <input
                className={fieldClass(Boolean(errors.tradeOther))}
                value={tradeOther}
                onChange={(e) => setTradeOther(e.target.value)}
                maxLength={200}
                placeholder="np. studnie i odwierty"
                aria-invalid={Boolean(errors.tradeOther)}
                aria-describedby={errors.tradeOther ? tradeOtherErrorId : undefined}
              />
              {errors.tradeOther ? (
                <p id={tradeOtherErrorId} className="budowlane-field-error" role="alert">
                  {errors.tradeOther}
                </p>
              ) : null}
            </label>
          ) : null}
        </fieldset>
      ) : null}

      {step === 2 ? (
        <div className="mt-6 budowlane-form-fields">
          <label className="budowlane-form-field">
            <span className="label">Miasto</span>
            <input
              className={fieldClass(Boolean(errors.city))}
              value={city}
              onChange={(e) => setCity(e.target.value)}
              maxLength={80}
              autoComplete="address-level2"
              required
              placeholder="np. Opole"
              aria-invalid={Boolean(errors.city)}
              aria-describedby={errors.city ? cityErrorId : undefined}
            />
            {errors.city ? (
              <p id={cityErrorId} className="budowlane-field-error" role="alert">
                {errors.city}
              </p>
            ) : null}
          </label>

          <fieldset className="border-0 p-0">
            <legend className="label mb-3 block">Masz stronę?</legend>
            <div
              className="budowlane-tiles budowlane-tiles--3"
              role="radiogroup"
              aria-label="Masz stronę?"
              aria-describedby={errors.hasWebsite ? websiteErrorId : undefined}
            >
              {WEBSITE_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={hasWebsite === option}
                  className={`budowlane-tile ${hasWebsite === option ? "is-selected" : ""}`}
                  onClick={() => selectWebsite(option)}
                >
                  {option}
                </button>
              ))}
            </div>
            {errors.hasWebsite ? (
              <p id={websiteErrorId} className="budowlane-field-error" role="alert">
                {errors.hasWebsite}
              </p>
            ) : null}
          </fieldset>
        </div>
      ) : null}

      {step === 3 ? (
        <div className="mt-6 budowlane-form-fields">
          <label className="budowlane-form-field">
            <span className="label">Imię</span>
            <input
              className={fieldClass(Boolean(errors.name))}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              maxLength={100}
              autoComplete="given-name"
              placeholder="np. Marek"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? nameErrorId : undefined}
            />
            {errors.name ? (
              <p id={nameErrorId} className="budowlane-field-error" role="alert">
                {errors.name}
              </p>
            ) : null}
          </label>

          <label className="budowlane-form-field">
            <span className="label">Telefon</span>
            <input
              className={fieldClass(Boolean(errors.phone))}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              placeholder="np. 600 123 456"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? phoneErrorId : undefined}
            />
            {errors.phone ? (
              <p id={phoneErrorId} className="budowlane-field-error" role="alert">
                {errors.phone}
              </p>
            ) : null}
          </label>

          <label className="budowlane-form-field">
            <span className="label">Nazwa firmy (opcjonalnie)</span>
            <input
              className={fieldClass()}
              value={firmName}
              onChange={(e) => setFirmName(e.target.value)}
              maxLength={120}
              autoComplete="organization"
              placeholder="np. Bud-Rem"
            />
          </label>

          <label className="budowlane-consent">
            <input
              type="checkbox"
              className={`budowlane-consent__box${errors.consent ? " is-invalid" : ""}`}
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              aria-invalid={Boolean(errors.consent)}
              aria-describedby={errors.consent ? consentErrorId : undefined}
            />
            <span>
              Wyrażam zgodę na kontakt telefoniczny w sprawie sprawdzenia widoczności firmy w Google
              i oferty. Szczegóły w{" "}
              <InlineLink href="/polityka-prywatnosci">polityce prywatności</InlineLink>.
            </span>
          </label>
          {errors.consent ? (
            <p id={consentErrorId} className="budowlane-field-error" role="alert">
              {errors.consent}
            </p>
          ) : null}
        </div>
      ) : null}

      {status === "error" ? (
        <p className="body-copy mt-6" role="alert">
          Coś poszło nie tak. Zadzwoń:{" "}
          <a
            href={`tel:${PHONE_TEL}`}
            className="underline underline-offset-4"
            onClick={() => trackBudowlane("telefon", { miejsce: "formularz-blad" })}
          >
            {PHONE_DISPLAY}
          </a>
        </p>
      ) : null}

      <div className="budowlane-form-nav mt-10 flex flex-wrap gap-4">
        {step > 1 ? (
          <button type="button" className="budowlane-form-back" onClick={onBack}>
            Wstecz
          </button>
        ) : null}
        {showNext ? (
          <button type="button" className="budowlane-form-next" onClick={onNext}>
            Dalej
          </button>
        ) : null}
        {step === 3 ? (
          <button type="submit" className="budowlane-form-next" disabled={status === "sending"}>
            {status === "sending" ? "Wysyłanie..." : "Wyślij"}
          </button>
        ) : null}
      </div>
    </form>
  );
}
