"use client";

import { getVisibleFaq } from "@/lib/zlecenia-config";
import { trackBudowlane } from "@/lib/budowlane-analytics";
import { PlusIcon } from "@/components/zlecenia/ZleceniaIcons";

export function ZleceniaFaq() {
  const items = getVisibleFaq();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px", marginTop: "32px" }}>
      {items.map((item, index) => (
        <details
          key={item.question}
          className="zlecenia-faq-item"
          onToggle={(event) => {
            if (event.currentTarget.open) {
              trackBudowlane("zlecenia_faq_open", { pytanie: index + 1 });
            }
          }}
        >
          <summary className="zlecenia-faq-summary">
            <span>{item.question}</span>
            <span className="zlecenia-faq-plus" aria-hidden="true">
              <PlusIcon size={16} />
            </span>
          </summary>
          <p className="zlecenia-faq-answer">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
