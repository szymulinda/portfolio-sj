"use client";

import { FormEvent, useEffect, useId, useState } from "react";
import {
  STRIPE_URL,
  TERMS_VERSION,
  ZLECENIA_COPY,
  buildStripeUrl,
} from "@/lib/zlecenia-config";
import { trackBudowlane } from "@/lib/budowlane-analytics";
import { ArrowRightIcon } from "@/components/zlecenia/ZleceniaIcons";

type ZleceniaStartFormProps = {
  termsReady: boolean;
};

type FormErrors = {
  imie?: string;
  nazwisko?: string;
  firma?: string;
  telefon?: string;
  email?: string;
  zgodaWarunki?: string;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const REF_ALPHABET =
  "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789";

function generateRefId(length = 10): string {
  const bytes = new Uint8Array(length);
  if (typeof crypto !== "undefined" && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  let out = "";
  for (let i = 0; i < length; i += 1) {
    out += REF_ALPHABET[bytes[i] % REF_ALPHABET.length];
  }
  return out;
}

export function ZleceniaStartForm({ termsReady }: ZleceniaStartFormProps) {
  const formId = useId();
  const isBlocked = !STRIPE_URL.trim() || !termsReady;

  const [imie, setImie] = useState("");
  const [nazwisko, setNazwisko] = useState("");
  const [firma, setFirma] = useState("");
  const [telefon, setTelefon] = useState("");
  const [email, setEmail] = useState("");
  const [zgodaWarunki, setZgodaWarunki] = useState(false);
  const [zgodaWhatsapp, setZgodaWhatsapp] = useState(false);
  const [botField, setBotField] = useState("");
  const [refId, setRefId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (!cancelled) {
        setRefId(generateRefId(10));
      }
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function validate(): boolean {
    const next: FormErrors = {};
    if (imie.trim().length < 2) {
      next.imie = "Podaj imię.";
    }
    if (nazwisko.trim().length < 2) {
      next.nazwisko = "Podaj nazwisko.";
    }
    if (firma.trim().length < 2) {
      next.firma = "Podaj nazwę firmy.";
    }
    if (telefon.replace(/\D/g, "").length < 9) {
      next.telefon = "Podaj numer telefonu.";
    }
    if (!EMAIL_PATTERN.test(email.trim())) {
      next.email = "Podaj poprawny adres e-mail.";
    }
    if (!zgodaWarunki) {
      next.zgodaWarunki =
        "Zaakceptuj Warunki usługi i Politykę prywatności, żeby przejść dalej.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isBlocked || submitting || !refId) return;

    setSubmitError("");
    if (!validate()) return;

    const cleanEmail = email.trim();
    const sentAtIso = new Date().toISOString();
    const whatsappValue = zgodaWhatsapp ? "tak" : "nie";

    if (botField.trim()) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "zlecenia-start",
          "bot-field": "",
          imie: imie.trim(),
          nazwisko: nazwisko.trim(),
          firma: firma.trim(),
          telefon: telefon.trim(),
          email: cleanEmail,
          zgoda_warunki: "tak",
          zgoda_whatsapp: whatsappValue,
          terms_version: TERMS_VERSION,
          czas_wyslania: sentAtIso,
          ref: refId,
        }).toString(),
      });

      if (!response.ok) {
        setSubmitError(ZLECENIA_COPY.start.errorMessage);
        setSubmitting(false);
        return;
      }

      trackBudowlane("zlecenia_start_wyslany", {
        zgoda_whatsapp: whatsappValue,
      });

      const stripeTarget = buildStripeUrl(cleanEmail, refId);
      trackBudowlane("zlecenia_platnosc_przekierowanie", {
        strona: "/zlecenia-z-google/start",
      });

      window.location.assign(stripeTarget);
    } catch {
      setSubmitError(ZLECENIA_COPY.start.errorMessage);
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      style={{
        marginTop: "32px",
        display: "flex",
        flexDirection: "column",
        gap: "16px",
        width: "100%",
        textAlign: "left",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          width: 0,
          height: 0,
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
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

      <input type="hidden" name="terms_version" value={TERMS_VERSION} />
      <input
        type="hidden"
        name="zgoda_whatsapp"
        value={zgodaWhatsapp ? "tak" : "nie"}
      />
      <input type="hidden" name="czas_wyslania" value="" />
      <input type="hidden" name="ref" value={refId} />

      <div className="zlecenia-two-col">
        <div>
          <label htmlFor={`${formId}-imie`} className="zlecenia-label">
            Imię
          </label>
          <input
            id={`${formId}-imie`}
            name="imie"
            type="text"
            placeholder="Jan"
            autoComplete="given-name"
            required
            value={imie}
            onChange={(e) => {
              setImie(e.target.value);
              if (errors.imie) setErrors((p) => ({ ...p, imie: undefined }));
            }}
            className="zlecenia-input"
            aria-invalid={Boolean(errors.imie)}
          />
          {errors.imie ? (
            <p style={{ color: "#E8500E", fontSize: "14px", margin: "6px 0 0" }}>
              {errors.imie}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor={`${formId}-nazwisko`} className="zlecenia-label">
            Nazwisko
          </label>
          <input
            id={`${formId}-nazwisko`}
            name="nazwisko"
            type="text"
            placeholder="Kowalski"
            autoComplete="family-name"
            required
            value={nazwisko}
            onChange={(e) => {
              setNazwisko(e.target.value);
              if (errors.nazwisko) {
                setErrors((p) => ({ ...p, nazwisko: undefined }));
              }
            }}
            className="zlecenia-input"
            aria-invalid={Boolean(errors.nazwisko)}
          />
          {errors.nazwisko ? (
            <p style={{ color: "#E8500E", fontSize: "14px", margin: "6px 0 0" }}>
              {errors.nazwisko}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <label htmlFor={`${formId}-firma`} className="zlecenia-label">
          Nazwa firmy
        </label>
        <input
          id={`${formId}-firma`}
          name="firma"
          type="text"
          placeholder="Remonty Kowalski"
          autoComplete="organization"
          required
          value={firma}
          onChange={(e) => {
            setFirma(e.target.value);
            if (errors.firma) setErrors((p) => ({ ...p, firma: undefined }));
          }}
          className="zlecenia-input"
          aria-invalid={Boolean(errors.firma)}
        />
        {errors.firma ? (
          <p style={{ color: "#E8500E", fontSize: "14px", margin: "6px 0 0" }}>
            {errors.firma}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={`${formId}-telefon`} className="zlecenia-label">
          Telefon
        </label>
        <input
          id={`${formId}-telefon`}
          name="telefon"
          type="tel"
          placeholder="600 100 200"
          autoComplete="tel"
          required
          value={telefon}
          onChange={(e) => {
            setTelefon(e.target.value);
            if (errors.telefon) setErrors((p) => ({ ...p, telefon: undefined }));
          }}
          className="zlecenia-input"
          aria-invalid={Boolean(errors.telefon)}
        />
        {errors.telefon ? (
          <p style={{ color: "#E8500E", fontSize: "14px", margin: "6px 0 0" }}>
            {errors.telefon}
          </p>
        ) : null}
      </div>

      <div>
        <label htmlFor={`${formId}-email`} className="zlecenia-label">
          E-mail
        </label>
        <input
          id={`${formId}-email`}
          name="email"
          type="email"
          placeholder="jan@firma.pl"
          autoComplete="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
          }}
          className="zlecenia-input"
          aria-invalid={Boolean(errors.email)}
        />
        {errors.email ? (
          <p style={{ color: "#E8500E", fontSize: "14px", margin: "6px 0 0" }}>
            {errors.email}
          </p>
        ) : null}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "4px" }}>
        <label className="zlecenia-checkbox-row">
          <input
            type="checkbox"
            name="zgoda_warunki"
            className="zlecenia-checkbox"
            required
            checked={zgodaWarunki}
            onChange={(e) => {
              setZgodaWarunki(e.target.checked);
              if (errors.zgodaWarunki) {
                setErrors((p) => ({ ...p, zgodaWarunki: undefined }));
              }
            }}
          />
          <span>
            Akceptuję{" "}
            <a
              href="/zlecenia-z-google/warunki"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", fontWeight: 600 }}
            >
              Warunki usługi
            </a>{" "}
            i{" "}
            <a
              href="/polityka-prywatnosci"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "underline", fontWeight: 600 }}
            >
              Politykę prywatności
            </a>
            .
          </span>
        </label>
        {errors.zgodaWarunki ? (
          <p style={{ color: "#E8500E", fontSize: "14px", margin: "0" }}>
            {errors.zgodaWarunki}
          </p>
        ) : null}

        <label className="zlecenia-checkbox-row">
          <input
            type="checkbox"
            className="zlecenia-checkbox"
            checked={zgodaWhatsapp}
            onChange={(e) => setZgodaWhatsapp(e.target.checked)}
          />
          <span>{ZLECENIA_COPY.start.whatsappConsentLabel}</span>
        </label>
      </div>

      {submitError ? (
        <p
          role="alert"
          style={{
            color: "#B91C1C",
            backgroundColor: "#FEF2F2",
            border: "1px solid #FECACA",
            borderRadius: "12px",
            padding: "12px 14px",
            fontSize: "15px",
            margin: 0,
          }}
        >
          {submitError}
        </p>
      ) : null}

      <div style={{ marginTop: "6px" }}>
        {isBlocked ? (
          <button type="button" disabled className="cta-disabled">
            {ZLECENIA_COPY.start.disabledLabel}
          </button>
        ) : (
          <button
            type="submit"
            disabled={submitting || !refId}
            className="cta cta-pulse"
            style={{ width: "100%" }}
          >
            <span>
              {submitting
                ? ZLECENIA_COPY.start.submittingLabel
                : ZLECENIA_COPY.start.submitLabel}
            </span>
            <ArrowRightIcon size={22} />
          </button>
        )}
      </div>
    </form>
  );
}
