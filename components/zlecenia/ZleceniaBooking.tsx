"use client";

import Image from "next/image";
import { FormEvent, useEffect, useId, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  BLOCKED_DATES,
  BOOKING_FALLBACK_URL,
  SLOTS_URL,
  WHATSAPP_URL,
  ZLECENIA_COPY,
} from "@/lib/zlecenia-config";
import {
  BookingDayOption,
  buildDayOption,
  buildWarsawIso,
  formatTerminWarsaw,
  getUpcomingMonThuDays,
  getWarsawParts,
  isBlockedDate,
} from "@/lib/zlecenia-dates";
import { trackBudowlane } from "@/lib/budowlane-analytics";
import {
  ArrowRightIcon,
  WhatsAppIcon,
} from "@/components/zlecenia/ZleceniaIcons";

type SlotItem = {
  iso: string;
  timeLabel: string;
};

type RemoteSlot = {
  start: string;
};

type BookingErrors = {
  imie?: string;
  telefon?: string;
};

const SKELETON_DAYS = [0, 1, 2];
const SKELETON_TIMES = [0, 1, 2, 3, 4, 5, 6, 7];

export function ZleceniaBookingSkeleton() {
  const hasSlotsUrl = SLOTS_URL.trim().length > 0;

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "24px",
        padding: "clamp(16px, 3vw, 32px)",
        boxShadow: "0 16px 50px rgba(15, 15, 15, 0.08)",
        textAlign: "left",
        marginTop: "28px",
      }}
    >
      {!hasSlotsUrl ? (
        <p
          style={{
            margin: "0 0 18px",
            fontSize: "14px",
            color: "#52525B",
          }}
        >
          {ZLECENIA_COPY.rozmowa.staticSlotsNote}
        </p>
      ) : null}
      <div aria-busy="true" aria-label="Ładowanie terminów">
        <div className="zlecenia-day-grid" aria-hidden="true">
          {SKELETON_DAYS.map((idx) => (
            <div key={idx} className="zlecenia-day-skeleton" />
          ))}
        </div>
        <div
          className="zlecenia-time-grid"
          style={{ marginTop: "16px" }}
          aria-hidden="true"
        >
          {SKELETON_TIMES.map((idx) => (
            <div key={idx} className="zlecenia-time-skeleton" />
          ))}
        </div>
      </div>
    </div>
  );
}

function buildStaticSlotsByDay(
  days: BookingDayOption[],
): Record<string, SlotItem[]> {
  const map: Record<string, SlotItem[]> = {};
  for (const day of days) {
    map[day.dateKey] = ZLECENIA_COPY.rozmowa.defaultSlots.map((time) => ({
      iso: buildWarsawIso(day.dateKey, time),
      timeLabel: time,
    }));
  }
  return map;
}

export function ZleceniaBooking() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const formId = useId();
  const hasSlotsUrl = SLOTS_URL.trim().length > 0;

  const [days, setDays] = useState<BookingDayOption[]>([]);
  const [slotsByDay, setSlotsByDay] = useState<Record<string, SlotItem[]>>({});
  const [selectedDayKey, setSelectedDayKey] = useState<string>("");
  const [selectedSlotIso, setSelectedSlotIso] = useState<string>("");
  const [ready, setReady] = useState(false);
  const [remoteFailed, setRemoteFailed] = useState(false);

  const [imie, setImie] = useState("");
  const [telefon, setTelefon] = useState("");
  const [botField, setBotField] = useState("");
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    let cancelled = false;

    if (!hasSlotsUrl) {
      queueMicrotask(() => {
        if (cancelled) return;
        const freshDays = getUpcomingMonThuDays(new Date(), BLOCKED_DATES);
        setDays(freshDays);
        setSlotsByDay(buildStaticSlotsByDay(freshDays));
        setSelectedDayKey(freshDays[0]?.dateKey ?? "");
        setReady(true);
      });
      return () => {
        cancelled = true;
      };
    }

    async function loadRemoteSlots() {
      try {
        const res = await fetch(SLOTS_URL);
        if (!res.ok) throw new Error("slots fetch failed");
        const data: unknown = await res.json();
        if (!Array.isArray(data)) throw new Error("invalid slots payload");

        const todayKey = getWarsawParts(new Date()).dateKey;
        const grouped: Record<string, SlotItem[]> = {};

        for (const entry of data as RemoteSlot[]) {
          if (!entry || typeof entry.start !== "string") continue;
          const parsed = new Date(entry.start);
          if (Number.isNaN(parsed.getTime())) continue;
          const p = getWarsawParts(parsed);
          if (isBlockedDate(p.dateKey, BLOCKED_DATES)) continue;
          const timeLabel = `${String(p.hour).padStart(2, "0")}:${String(p.minute).padStart(2, "0")}`;
          if (!grouped[p.dateKey]) grouped[p.dateKey] = [];
          grouped[p.dateKey].push({ iso: entry.start, timeLabel });
        }

        const dateKeys = Object.keys(grouped).sort().slice(0, 3);
        if (dateKeys.length === 0) throw new Error("no slots");

        for (const key of dateKeys) {
          grouped[key].sort((a, b) => a.iso.localeCompare(b.iso));
        }

        if (!cancelled) {
          const nextDays = dateKeys.map((k) => buildDayOption(k, todayKey));
          setDays(nextDays);
          setSlotsByDay(grouped);
          setSelectedDayKey(nextDays[0]?.dateKey ?? "");
          setSelectedSlotIso("");
          setReady(true);
        }
      } catch {
        if (!cancelled) {
          setRemoteFailed(true);
          setReady(true);
        }
      }
    }

    loadRemoteSlots();
    return () => {
      cancelled = true;
    };
  }, [hasSlotsUrl]);

  const activeSlots = useMemo(
    () => slotsByDay[selectedDayKey] ?? [],
    [slotsByDay, selectedDayKey],
  );

  const formattedSelectedTermin = useMemo(
    () => formatTerminWarsaw(selectedSlotIso),
    [selectedSlotIso],
  );

  const zrodlo = searchParams.get("utm_source")?.trim() || "strona";

  function handleDaySelect(dayKey: string) {
    setSelectedDayKey(dayKey);
    setSelectedSlotIso("");
    setSubmitError("");
  }

  function handleSlotSelect(slot: SlotItem) {
    setSelectedSlotIso(slot.iso);
    setSubmitError("");
    trackBudowlane("zlecenia_slot_wybrany", {
      dzien: selectedDayKey,
      godzina: slot.timeLabel,
    });
  }

  function validate(): boolean {
    const next: BookingErrors = {};
    if (imie.trim().length < 2) {
      next.imie = "Podaj imię.";
    }
    if (telefon.replace(/\D/g, "").length < 9) {
      next.telefon = "Podaj numer telefonu.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedSlotIso || submitting) return;

    setSubmitError("");
    if (!validate()) return;

    if (botField.trim()) {
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "zlecenia-rozmowa",
          "bot-field": "",
          imie: imie.trim(),
          telefon: telefon.trim(),
          termin_iso: selectedSlotIso,
          zrodlo,
        }).toString(),
      });

      if (!response.ok) {
        setSubmitError(ZLECENIA_COPY.rozmowa.errorMessage);
        setSubmitting(false);
        return;
      }

      trackBudowlane("zlecenia_rozmowa_wyslana", { zrodlo });
      router.push(
        `/zlecenia-z-google/umowione?termin=${encodeURIComponent(selectedSlotIso)}`,
      );
    } catch {
      setSubmitError(ZLECENIA_COPY.rozmowa.errorMessage);
      setSubmitting(false);
    }
  }

  return (
    <div
      style={{
        backgroundColor: "#FFFFFF",
        borderRadius: "24px",
        padding: "clamp(16px, 3vw, 32px)",
        boxShadow: "0 16px 50px rgba(15, 15, 15, 0.08)",
        textAlign: "left",
        marginTop: "28px",
      }}
    >
      {!hasSlotsUrl ? (
        <p
          style={{
            margin: "0 0 18px",
            fontSize: "14px",
            color: "#52525B",
          }}
        >
          {ZLECENIA_COPY.rozmowa.staticSlotsNote}
        </p>
      ) : null}

      {remoteFailed && BOOKING_FALLBACK_URL.trim() ? (
        <div style={{ textAlign: "center", padding: "12px 0" }}>
          <a
            href={BOOKING_FALLBACK_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="cta"
            style={{ width: "100%", maxWidth: "420px" }}
          >
            <span>{ZLECENIA_COPY.rozmowa.fallbackCta}</span>
            <ArrowRightIcon size={22} />
          </a>
        </div>
      ) : !ready ? (
        <div aria-busy="true" aria-label="Ładowanie terminów">
          <div className="zlecenia-day-grid" aria-hidden="true">
            {SKELETON_DAYS.map((idx) => (
              <div key={idx} className="zlecenia-day-skeleton" />
            ))}
          </div>
          <div
            className="zlecenia-time-grid"
            style={{ marginTop: "16px" }}
            aria-hidden="true"
          >
            {SKELETON_TIMES.map((idx) => (
              <div key={idx} className="zlecenia-time-skeleton" />
            ))}
          </div>
        </div>
      ) : (
        <>
          <div
            className="zlecenia-day-grid"
            role="group"
            aria-label="Wybierz dzień"
          >
            {days.map((day) => {
              const isSelected = selectedDayKey === day.dateKey;
              return (
                <button
                  key={day.dateKey}
                  type="button"
                  className="zlecenia-day-btn"
                  aria-pressed={isSelected}
                  onClick={() => handleDaySelect(day.dateKey)}
                >
                  <span
                    style={{
                      fontWeight: 700,
                      fontSize: "clamp(12.5px, 3.3vw, 16px)",
                      lineHeight: 1.2,
                    }}
                  >
                    {day.labelTop}
                  </span>
                  <span
                    style={{ fontWeight: 500, fontSize: "14px", lineHeight: 1.2 }}
                  >
                    {day.labelBottom}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="zlecenia-time-grid"
            style={{ marginTop: "16px" }}
            role="group"
            aria-label="Wybierz godzinę"
          >
            {activeSlots.map((slot) => {
              const isSelected = selectedSlotIso === slot.iso;
              return (
                <button
                  key={slot.iso}
                  type="button"
                  className="zlecenia-time-btn"
                  aria-pressed={isSelected}
                  onClick={() => handleSlotSelect(slot)}
                >
                  {slot.timeLabel}
                </button>
              );
            })}
          </div>

          {selectedSlotIso && formattedSelectedTermin ? (
            <form
              onSubmit={handleSubmit}
              noValidate
              style={{
                marginTop: "22px",
                paddingTop: "22px",
                borderTop: "1px solid #E4E4E7",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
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

              <input type="hidden" name="termin_iso" value={selectedSlotIso} />
              <input type="hidden" name="zrodlo" value={zrodlo} />

              <p
                style={{
                  margin: 0,
                  fontWeight: 700,
                  fontSize: "18px",
                  lineHeight: 1.4,
                  color: "#0F0F0F",
                }}
              >
                {ZLECENIA_COPY.rozmowa.selectedPrefix}
                <span style={{ color: "#E8500E" }}>
                  {formattedSelectedTermin}
                </span>
              </p>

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
                      if (errors.imie) {
                        setErrors((p) => ({ ...p, imie: undefined }));
                      }
                    }}
                    className="zlecenia-input zlecenia-input--booking"
                    aria-invalid={Boolean(errors.imie)}
                  />
                  {errors.imie ? (
                    <p
                      style={{
                        color: "#E8500E",
                        fontSize: "14px",
                        margin: "6px 0 0",
                      }}
                    >
                      {errors.imie}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-telefon`}
                    className="zlecenia-label"
                  >
                    Telefon (WhatsApp)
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
                      if (errors.telefon) {
                        setErrors((p) => ({ ...p, telefon: undefined }));
                      }
                    }}
                    className="zlecenia-input zlecenia-input--booking"
                    aria-invalid={Boolean(errors.telefon)}
                  />
                  {errors.telefon ? (
                    <p
                      style={{
                        color: "#E8500E",
                        fontSize: "14px",
                        margin: "6px 0 0",
                      }}
                    >
                      {errors.telefon}
                    </p>
                  ) : null}
                </div>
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

              <button
                type="submit"
                disabled={submitting}
                className="cta zlecenia-cta-confirm"
                style={{ width: "100%" }}
              >
                <span>
                  {submitting
                    ? ZLECENIA_COPY.rozmowa.submittingLabel
                    : ZLECENIA_COPY.rozmowa.confirmCta}
                </span>
                <ArrowRightIcon size={22} />
              </button>

              <p
                style={{
                  margin: "-4px 0 0",
                  fontSize: "13px",
                  color: "#71717A",
                  textAlign: "center",
                }}
              >
                {ZLECENIA_COPY.rozmowa.confirmNote}
              </p>
            </form>
          ) : null}
        </>
      )}

      {WHATSAPP_URL.trim() ? (
        <div
          style={{
            marginTop: "24px",
            paddingTop: "22px",
            borderTop: "1px solid #E4E4E7",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Image
              src="/szymon-portret.webp"
              alt="Szymon Jurkun"
              width={48}
              height={48}
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "9999px",
                objectFit: "cover",
                objectPosition: "50% 20%",
              }}
            />
            <span
              style={{ fontWeight: 700, fontSize: "17px", color: "#0F0F0F" }}
            >
              {ZLECENIA_COPY.rozmowa.whatsappTitle}
            </span>
          </div>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="zlecenia-btn-secondary"
          >
            <WhatsAppIcon size={20} />
            <span>{ZLECENIA_COPY.rozmowa.whatsappCta}</span>
          </a>
        </div>
      ) : null}
    </div>
  );
}
