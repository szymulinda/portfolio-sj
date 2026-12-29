"use client";

import { useSearchParams } from "next/navigation";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { formatTerminWarsaw } from "@/lib/zlecenia-dates";

export function ZleceniaUmowioneSlot() {
  const searchParams = useSearchParams();
  const terminRaw = searchParams.get("termin");
  const formatted = formatTerminWarsaw(terminRaw);

  if (!formatted) return null;

  return (
    <div
      style={{
        marginTop: "24px",
        padding: "16px 22px",
        borderRadius: "16px",
        backgroundColor: "#FFF7F2",
        border: "1.5px solid #FED7AA",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
      }}
    >
      <span style={{ fontSize: "14px", fontWeight: 600, color: "#52525B" }}>
        {ZLECENIA_COPY.umowione.slotLabel}
      </span>
      <span style={{ fontSize: "20px", fontWeight: 800, color: "#E8500E" }}>
        {formatted}
      </span>
    </div>
  );
}
