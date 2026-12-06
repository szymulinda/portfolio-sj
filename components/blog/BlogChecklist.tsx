export default function BlogChecklist({
  title,
  items,
  ordered = false,
}: {
  title?: string;
  items: React.ReactNode[];
  ordered?: boolean;
}) {
  const ListTag = ordered ? "ol" : "ul";
  return (
    <div className="blog-checklist">
      {title ? <p className="blog-checklist__title">{title}</p> : null}
      <ListTag className="blog-checklist__list">
        {items.map((item, i) => (
          <li key={i} className="blog-checklist__item">
            <span className="blog-checklist__mark" aria-hidden>
              {ordered ? (
                <span className="blog-checklist__index">{i + 1}</span>
              ) : (
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75">
                  <rect x="1.5" y="1.5" width="13" height="13" rx="2" />
                  <path d="M4.5 8.2 6.8 10.5 11.5 5.5" />
                </svg>
              )}
            </span>
            <span className="blog-checklist__text">{item}</span>
          </li>
        ))}
      </ListTag>
    </div>
  );
}
