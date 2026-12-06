type TrackProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    umami?: {
      track: (event: string, data?: TrackProps) => void;
    };
  }
}

/** Fire Umami event when the script is present; no-op otherwise. Never send PII. */
export function trackBudowlane(event: string, data?: TrackProps) {
  if (typeof window === "undefined") return;
  try {
    window.umami?.track(event, data);
  } catch {
    // ignore analytics failures
  }
}
