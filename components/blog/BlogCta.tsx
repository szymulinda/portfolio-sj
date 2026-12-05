import Button from "@/components/Button";
import { fraunces } from "@/lib/fonts";
import { PHONE_DISPLAY, PHONE_TEL } from "@/lib/pages/strony-budowlane";

export default function BlogCta() {
  return (
    <aside className="mt-16 border-t border-[var(--line)] pt-10">
      <h2 className={`${fraunces.className} text-[clamp(1.4rem,2.5vw,1.9rem)] font-semibold`}>
        Sprawdzę bezpłatnie, gdzie jest Twoja firma w Google
      </h2>
      <p className="body-copy mt-4 max-w-[70ch]">
        Napisz, czym się zajmujesz i w jakim mieście działasz. Oddzwonię z krótką oceną widoczności
        - bez zobowiązań.
      </p>
      <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
        <Button href="/strony-dla-firm-budowlanych#formularz" variant="primary">
          Bezpłatne sprawdzenie
        </Button>
        <a
          href={`tel:${PHONE_TEL}`}
          className="font-medium text-[var(--text)] underline underline-offset-4 hover:text-[var(--accent)]"
        >
          {PHONE_DISPLAY}
        </a>
      </div>
    </aside>
  );
}
