"use client";

import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { trackBudowlane } from "@/lib/budowlane-analytics";

type ZleceniaTrackedLinkProps = {
  href: string;
  event: "zlecenia_cta_rozmowa" | "zlecenia_cta_start";
  strona: string;
  miejsce: string;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
};

export function ZleceniaTrackedLink({
  href,
  event,
  strona,
  miejsce,
  className,
  style,
  children,
}: ZleceniaTrackedLinkProps) {
  return (
    <Link
      href={href}
      className={className}
      style={style}
      onClick={() => trackBudowlane(event, { strona, miejsce })}
    >
      {children}
    </Link>
  );
}
