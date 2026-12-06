export default function BlogProof({
  note,
}: {
  /** Optional extra sentence under badges (e.g. zapytania). */
  note?: string;
}) {
  return (
    <aside className="blog-proof" aria-label="Dowód widoczności">
      <p className="blog-proof__eyebrow">Firma budowlana z Opola</p>
      <div className="blog-proof__badges">
        <span className="blog-proof__badge">1. miejsce - nadzór inwestorski Opole</span>
        <span className="blog-proof__badge">2. - roboty budowlane Opole</span>
        <span className="blog-proof__badge">3. - kosztorysy budowlane Opole</span>
      </div>
      <p className="blog-proof__caption">
        Stan na 12.10.2026, wyniki bezpłatne Google
        {note ? `. ${note}` : "."}
      </p>
    </aside>
  );
}
