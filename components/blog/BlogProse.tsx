/** Paragraph / text helpers for article bodies - keep measure and rhythm consistent. */
export function BlogP({ children }: { children: React.ReactNode }) {
  return <p className="blog-p">{children}</p>;
}
