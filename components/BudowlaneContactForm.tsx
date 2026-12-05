"use client";

import { FormEvent, useState } from "react";
import Button from "@/components/Button";
import { site } from "@/lib/content";
import { InlineLink } from "@/components/InlineLink";
import { stronyBudowlane } from "@/lib/pages/strony-budowlane";

type Status = "idle" | "sending" | "success" | "error";

type FieldErrors = {
  name?: string;
  phone?: string;
  firmName?: string;
  city?: string;
  trade?: string;
  consent?: string;
};

export default function BudowlaneContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<FieldErrors>({});

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const honeypot = String(data.get("company") ?? "").trim();
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").trim();
    const firmName = String(data.get("firmName") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();
    const trade = String(data.get("trade") ?? "").trim();
    const consent = data.get("consent") === "on";

    if (honeypot) {
      setStatus("success");
      return;
    }

    const nextErrors: FieldErrors = {};
    if (name.length < 2 || name.length > 100) {
      nextErrors.name = "Podaj imię (2-100 znaków).";
    }
    if (phone.replace(/\D/g, "").length < 9) {
      nextErrors.phone = "Podaj numer telefonu.";
    }
    if (firmName.length < 2) {
      nextErrors.firmName = "Podaj nazwę firmy.";
    }
    if (city.length < 2) {
      nextErrors.city = "Podaj miasto.";
    }
    if (trade.length < 5) {
      nextErrors.trade = "Napisz krótko, czym się zajmujesz.";
    }
    if (!consent) {
      nextErrors.consent = "Zaznacz zgodę, żebym mógł oddzwonić.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("sending");

    try {
      const response = await fetch("/api/kontakt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          formType: "budowlane",
          name,
          phone,
          firmName,
          city,
          trade,
          consent: true,
          company: honeypot,
        }),
      });

      if (response.ok) {
        setStatus("success");
        return;
      }

      setStatus("error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return <p className="lead mt-6 max-w-xl">{stronyBudowlane.formSuccess}</p>;
  }

  const field =
    "mt-2 w-full border-b border-[var(--line)] bg-transparent py-3 text-[0.95rem] text-[var(--text)] outline-none focus:border-[var(--line-strong)]";

  return (
    <form onSubmit={onSubmit} className="relative mt-6 max-w-xl space-y-6" noValidate>
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden>
        <label>
          Strona
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="block">
        <span className="label">Imię</span>
        <input name="name" required minLength={2} maxLength={100} className={field} autoComplete="given-name" />
        {errors.name ? (
          <span className="mt-2 block text-[0.875rem] text-[var(--accent)]">{errors.name}</span>
        ) : null}
      </label>

      <label className="block">
        <span className="label">Telefon</span>
        <input
          name="phone"
          type="tel"
          required
          inputMode="tel"
          className={field}
          autoComplete="tel"
        />
        {errors.phone ? (
          <span className="mt-2 block text-[0.875rem] text-[var(--accent)]">{errors.phone}</span>
        ) : null}
      </label>

      <label className="block">
        <span className="label">Nazwa firmy</span>
        <input name="firmName" required maxLength={120} className={field} autoComplete="organization" />
        {errors.firmName ? (
          <span className="mt-2 block text-[0.875rem] text-[var(--accent)]">{errors.firmName}</span>
        ) : null}
      </label>

      <label className="block">
        <span className="label">Miasto</span>
        <input name="city" required maxLength={80} className={field} autoComplete="address-level2" />
        {errors.city ? (
          <span className="mt-2 block text-[0.875rem] text-[var(--accent)]">{errors.city}</span>
        ) : null}
      </label>

      <label className="block">
        <span className="label">Czym się zajmujesz</span>
        <textarea
          name="trade"
          rows={4}
          required
          minLength={5}
          maxLength={2000}
          className={`${field} resize-none`}
          placeholder="Np. remonty łazienek, dachy, nadzór inwestorski..."
        />
        {errors.trade ? (
          <span className="mt-2 block text-[0.875rem] text-[var(--accent)]">{errors.trade}</span>
        ) : null}
      </label>

      <label className="flex items-start gap-3 text-[13px] leading-relaxed text-[var(--text-muted)]">
        <input
          name="consent"
          type="checkbox"
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
        />
        <span>
          Wyrażam zgodę na kontakt telefoniczny w sprawie sprawdzenia widoczności firmy w Google i
          oferty. Szczegóły w{" "}
          <InlineLink href="/polityka-prywatnosci">polityce prywatności</InlineLink>.
        </span>
      </label>
      {errors.consent ? (
        <span className="block text-[0.875rem] text-[var(--accent)]">{errors.consent}</span>
      ) : null}

      {status === "error" ? (
        <p className="body-copy">
          Wysyłka nie doszła. Napisz na{" "}
          <a href={`mailto:${site.email}`} className="underline underline-offset-4">
            {site.email}
          </a>{" "}
          albo zadzwoń.
        </p>
      ) : null}

      <Button type="submit" variant="primary" disabled={status === "sending"}>
        {status === "sending" ? "Wysyłanie..." : stronyBudowlane.ctaPrimary}
      </Button>
    </form>
  );
}
