import { stronyBudowlane } from "@/lib/pages/strony-budowlane";

export default function BlogProof({
  note,
}: {
  /** Optional extra sentence under badges (e.g. zapytania). */
  note?: string;
}) {
  const captionNote =
    note ??
    `6+ zapytań od firm w niecałe 2 tygodnie od publikacji - dane od właściciela, stan na ${stronyBudowlane.proofLeadsCheckedAt}`;

  return (
    <aside className="blog-proof" aria-label="Dowód widoczności">
      <p className="blog-proof__eyebrow">Firma budowlana z Opola</p>
      <div className="blog-proof__badges">
        {stronyBudowlane.blogProofBadges.map((badge) => (
          <span key={badge} className="blog-proof__badge">
            {badge}
          </span>
        ))}
      </div>
      <p className="blog-proof__caption">
        Stan na {stronyBudowlane.proofRankCheckedAt}, wyniki bezpłatne Google. {captionNote}.
      </p>
    </aside>
  );
}
