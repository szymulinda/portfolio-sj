import { fraunces } from "@/lib/fonts";

export default function BlogSectionHeading({
  id,
  index,
  children,
}: {
  id: string;
  index: number;
  children: React.ReactNode;
}) {
  const num = String(index).padStart(2, "0");
  return (
    <h2 id={id} className={`blog-h2 scroll-mt-28 ${fraunces.className}`}>
      <span className="blog-h2__num" aria-hidden>
        {num}
      </span>
      <span className="blog-h2__title">{children}</span>
    </h2>
  );
}
