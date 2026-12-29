import { BLOCKED_DATES, TIMEZONE } from "@/lib/zlecenia-config";

const WEEKDAY_FULL_PL: Record<number, string> = {
  0: "niedziela",
  1: "poniedziałek",
  2: "wtorek",
  3: "środa",
  4: "czwartek",
  5: "piątek",
  6: "sobota",
};

const WEEKDAY_CAP_PL: Record<number, string> = {
  0: "Niedziela",
  1: "Poniedziałek",
  2: "Wtorek",
  3: "Środa",
  4: "Czwartek",
  5: "Piątek",
  6: "Sobota",
};

const WEEKDAY_SHORT_PL: Record<number, string> = {
  0: "niedz.",
  1: "pon.",
  2: "wt.",
  3: "śr.",
  4: "czw.",
  5: "pt.",
  6: "sob.",
};

export type WarsawDateParts = {
  year: number;
  month: number;
  day: number;
  hour: number;
  minute: number;
  weekday: number;
  dateKey: string;
};

export type BookingDayOption = {
  dateKey: string;
  labelTop: string;
  labelBottom: string;
  weekdayFull: string;
  dayMonth: string;
};

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

export function getWarsawParts(date: Date): WarsawDateParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(date);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = part.value;
    }
  }

  const year = Number(map.year);
  const month = Number(map.month);
  const day = Number(map.day);
  const rawHour = Number(map.hour);
  const hour = rawHour === 24 ? 0 : rawHour;
  const minute = Number(map.minute);
  const weekday = new Date(Date.UTC(year, month - 1, day)).getUTCDay();

  return {
    year,
    month,
    day,
    hour,
    minute,
    weekday,
    dateKey: `${year}-${pad2(month)}-${pad2(day)}`,
  };
}

/** Computes the exact UTC offset string (+01:00 or +02:00) for a Warsaw local date and time. */
export function getWarsawOffsetString(
  year: number,
  month: number,
  day: number,
  hour: number,
  minute: number,
): string {
  // Start with a UTC guess and inspect the Warsaw wall-clock reading at that instant.
  const utcGuess = Date.UTC(year, month - 1, day, hour, minute);
  const warsawAtGuess = getWarsawParts(new Date(utcGuess));
  const warsawAsUtc = Date.UTC(
    warsawAtGuess.year,
    warsawAtGuess.month - 1,
    warsawAtGuess.day,
    warsawAtGuess.hour,
    warsawAtGuess.minute,
  );
  const offsetMinutes = Math.round((warsawAsUtc - utcGuess) / 60000);

  // Refine once around DST transition boundaries.
  const refinedUtc = utcGuess - offsetMinutes * 60000;
  const warsawRefined = getWarsawParts(new Date(refinedUtc));
  const refinedAsUtc = Date.UTC(
    warsawRefined.year,
    warsawRefined.month - 1,
    warsawRefined.day,
    warsawRefined.hour,
    warsawRefined.minute,
  );
  const finalOffsetMinutes = Math.round((refinedAsUtc - refinedUtc) / 60000);

  const sign = finalOffsetMinutes >= 0 ? "+" : "-";
  const abs = Math.abs(finalOffsetMinutes);
  const offH = pad2(Math.floor(abs / 60));
  const offM = pad2(abs % 60);
  return `${sign}${offH}:${offM}`;
}

export function buildWarsawIso(dateKey: string, timeHHMM: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const [hh, mm] = timeHHMM.split(":").map(Number);
  const offset = getWarsawOffsetString(y, m, d, hh, mm);
  return `${dateKey}T${pad2(hh)}:${pad2(mm)}:00${offset}`;
}

export function addDaysToDateKey(dateKey: string, daysToAdd: number): {
  dateKey: string;
  year: number;
  month: number;
  day: number;
  weekday: number;
} {
  const [y, m, d] = dateKey.split("-").map(Number);
  const next = new Date(Date.UTC(y, m - 1, d + daysToAdd));
  const year = next.getUTCFullYear();
  const month = next.getUTCMonth() + 1;
  const day = next.getUTCDate();
  return {
    dateKey: `${year}-${pad2(month)}-${pad2(day)}`,
    year,
    month,
    day,
    weekday: next.getUTCDay(),
  };
}

export function buildDayOption(
  dateKey: string,
  todayWarsawKey: string,
): BookingDayOption {
  const [y, m, d] = dateKey.split("-").map(Number);
  const weekday = new Date(Date.UTC(y, m - 1, d)).getUTCDay();
  const dayMonth = `${pad2(d)}.${pad2(m)}`;
  const tomorrowKey = addDaysToDateKey(todayWarsawKey, 1).dateKey;
  const isTomorrow = dateKey === tomorrowKey;

  return {
    dateKey,
    labelTop: isTomorrow ? "Jutro" : WEEKDAY_CAP_PL[weekday],
    labelBottom: isTomorrow
      ? `${WEEKDAY_SHORT_PL[weekday]} ${dayMonth}`
      : dayMonth,
    weekdayFull: WEEKDAY_FULL_PL[weekday],
    dayMonth,
  };
}

export function isBlockedDate(
  dateKey: string,
  blockedDates: readonly string[] = BLOCKED_DATES,
): boolean {
  return blockedDates.includes(dateKey);
}

/** Returns the 3 nearest Mon-Thu days starting from tomorrow in Europe/Warsaw, skipping blocked dates. */
export function getUpcomingMonThuDays(
  now: Date = new Date(),
  blockedDates: readonly string[] = BLOCKED_DATES,
): BookingDayOption[] {
  const todayKey = getWarsawParts(now).dateKey;
  const blockedSet = new Set(blockedDates);
  const result: BookingDayOption[] = [];

  for (let offset = 1; offset <= 60 && result.length < 3; offset += 1) {
    const candidate = addDaysToDateKey(todayKey, offset);
    // 1 = Mon, 2 = Tue, 3 = Wed, 4 = Thu
    if (
      candidate.weekday >= 1 &&
      candidate.weekday <= 4 &&
      !blockedSet.has(candidate.dateKey)
    ) {
      result.push(buildDayOption(candidate.dateKey, todayKey));
    }
  }

  return result;
}

/** Formats an ISO timestamp in Europe/Warsaw as e.g. "wtorek 12.01, 17:30". */
export function formatTerminWarsaw(iso: string | null | undefined): string | null {
  if (!iso) return null;
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return null;

  const p = getWarsawParts(parsed);
  const weekdayName = WEEKDAY_FULL_PL[p.weekday];
  return `${weekdayName} ${pad2(p.day)}.${pad2(p.month)}, ${pad2(p.hour)}:${pad2(p.minute)}`;
}
