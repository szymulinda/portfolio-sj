import { fraunces } from "@/lib/fonts";

export default function TableOfContents({
  items,
}: {
  items: { id: string; title: string }[];
}) {
  if (items.length < 3) return null;

  return (
    <nav aria-label="Spis treści" className="mt-10 max-w-[70ch] border border-[var(--line)] p-6">
      <p className={`${fraunces.className} text-[1.1rem] font-semibold`}>Spis treści</p>
      <ol className="mt-4 space-y-3">
        {items.map((item, index) => (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              className="body-copy underline decoration-[var(--line)] underline-offset-4 hover:text-[var(--accent)]"
            >
              {index + 1}. {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
