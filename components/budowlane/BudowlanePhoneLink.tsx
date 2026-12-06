"use client";

import type { ReactNode } from "react";
import { PHONE_TEL } from "@/lib/pages/strony-budowlane";
import { trackBudowlane } from "@/lib/budowlane-analytics";

export function BudowlanePhoneLink({
  miejsce,
  className,
  children,
}: {
  miejsce: "hero" | "pasek" | "formularz" | "cta-koniec";
  className?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={`tel:${PHONE_TEL}`}
      className={className}
      onClick={() => trackBudowlane("telefon", { miejsce })}
    >
      {children}
    </a>
  );
}
