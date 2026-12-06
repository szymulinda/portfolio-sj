"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { trackBudowlane } from "@/lib/budowlane-analytics";

export const TRADES = [
  "Budowa domów",
  "Remonty i wykończenia",
  "Dachy",
  "Elewacje",
  "Nadzór i kosztorysy",
  "Inne",
] as const;

export type Trade = (typeof TRADES)[number];
export type FormStep = 1 | 2 | 3;

const TRADE_TO_SLUG: Record<Trade, string> = {
  "Budowa domów": "budowa-domow",
  "Remonty i wykończenia": "remonty",
  Dachy: "dachy",
  Elewacje: "elewacje",
  "Nadzór i kosztorysy": "nadzor",
  Inne: "inne",
};

const SLUG_TO_TRADE = Object.fromEntries(
  Object.entries(TRADE_TO_SLUG).map(([trade, slug]) => [slug, trade])
) as Record<string, Trade>;

type BudowlaneFormContextValue = {
  step: FormStep;
  setStep: (step: FormStep) => void;
  trade: string;
  setTrade: (trade: string) => void;
  tradeOther: string;
  setTradeOther: (value: string) => void;
  selectTrade: (trade: string, source: "hero" | "sekcja") => void;
  goToStep: (step: FormStep) => void;
};

const BudowlaneFormContext = createContext<BudowlaneFormContextValue | null>(null);

function readTradeFromUrl(): { trade: string; step: FormStep } | null {
  if (typeof window === "undefined") return null;
  const slug = new URLSearchParams(window.location.search).get("branza");
  if (!slug) return null;
  const trade = SLUG_TO_TRADE[slug];
  if (!trade) return null;
  return { trade, step: trade === "Inne" ? 1 : 2 };
}

function writeTradeToUrl(trade: string) {
  if (typeof window === "undefined") return;
  const url = new URL(window.location.href);
  const slug = TRADE_TO_SLUG[trade as Trade];
  if (slug) url.searchParams.set("branza", slug);
  else url.searchParams.delete("branza");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
}

type ProviderProps = {
  children: ReactNode;
  /** When false, selection does not touch the URL (blog embeds). Default true. */
  syncUrl?: boolean;
  /** Overrides Umami `miejsce` (blog-srodek / blog-koniec / blog-lista). */
  analyticsPlace?: string;
  analyticsSlug?: string;
};

export function BudowlaneFormProvider({
  children,
  syncUrl = true,
  analyticsPlace,
  analyticsSlug,
}: ProviderProps) {
  const [step, setStep] = useState<FormStep>(1);
  const [trade, setTrade] = useState("");
  const [tradeOther, setTradeOther] = useState("");
  const [hydrated, setHydrated] = useState(false);
  const stepRef = useRef<FormStep>(1);
  const syncUrlRef = useRef(syncUrl);
  const analyticsPlaceRef = useRef(analyticsPlace);
  const analyticsSlugRef = useRef(analyticsSlug);
  syncUrlRef.current = syncUrl;
  analyticsPlaceRef.current = analyticsPlace;
  analyticsSlugRef.current = analyticsSlug;

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    if (syncUrl) {
      const fromUrl = readTradeFromUrl();
      if (fromUrl) {
        setTrade(fromUrl.trade);
        setStep(fromUrl.step);
        stepRef.current = fromUrl.step;
      }
    }
    setHydrated(true);
  }, [syncUrl]);

  const trackProps = useCallback(() => {
    const miejsce = analyticsPlaceRef.current;
    const slug = analyticsSlugRef.current;
    if (!miejsce && !slug) return undefined;
    return {
      ...(miejsce ? { miejsce } : {}),
      ...(slug ? { slug } : {}),
    };
  }, []);

  const goToStep = useCallback(
    (next: FormStep) => {
      const prev = stepRef.current;
      if (next > prev) {
        const props = trackProps();
        if (next === 2) trackBudowlane("formularz-krok-2", props);
        if (next === 3) trackBudowlane("formularz-krok-3", props);
      }
      stepRef.current = next;
      setStep(next);
    },
    [trackProps]
  );

  const selectTrade = useCallback(
    (value: string, source: "hero" | "sekcja") => {
      setTrade(value);
      if (syncUrlRef.current) writeTradeToUrl(value);

      const place = analyticsPlaceRef.current ?? source;
      const slug = analyticsSlugRef.current;
      const branza = TRADE_TO_SLUG[value as Trade];
      trackBudowlane("formularz-start", {
        miejsce: place,
        ...(slug ? { slug } : {}),
        ...(branza ? { branza } : {}),
      });

      if (value === "Inne") {
        stepRef.current = 1;
        setStep(1);
        if (source === "hero" && syncUrlRef.current) {
          requestAnimationFrame(() => {
            document.getElementById("formularz")?.scrollIntoView({ behavior: "smooth" });
          });
        }
        return;
      }

      if (stepRef.current < 2) {
        trackBudowlane("formularz-krok-2", trackProps());
      }
      stepRef.current = 2;
      setStep(2);
      if (source === "hero" && syncUrlRef.current) {
        requestAnimationFrame(() => {
          document.getElementById("formularz")?.scrollIntoView({ behavior: "smooth" });
        });
      }
    },
    [trackProps]
  );

  const value = useMemo(
    () => ({
      step,
      setStep,
      trade,
      setTrade,
      tradeOther,
      setTradeOther,
      selectTrade,
      goToStep,
    }),
    [step, trade, tradeOther, selectTrade, goToStep]
  );

  // Avoid flashing step 1 before URL hydration when ?branza= is present
  if (!hydrated) {
    return <BudowlaneFormContext.Provider value={value}>{children}</BudowlaneFormContext.Provider>;
  }

  return <BudowlaneFormContext.Provider value={value}>{children}</BudowlaneFormContext.Provider>;
}

export function useBudowlaneForm() {
  const ctx = useContext(BudowlaneFormContext);
  if (!ctx) {
    throw new Error("useBudowlaneForm must be used within BudowlaneFormProvider");
  }
  return ctx;
}
