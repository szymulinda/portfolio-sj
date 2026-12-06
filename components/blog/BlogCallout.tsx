type Variant = "wskazowka" | "uwaga" | "rozmowy";

const LABELS: Record<Variant, string> = {
  wskazowka: "Wskazówka",
  uwaga: "Uwaga",
  rozmowy: "Z rozmów z firmami",
};

function Icon({ variant }: { variant: Variant }) {
  if (variant === "uwaga") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M12 9v4m0 4h.01M10.3 4.9 2.8 18a2 2 0 0 0 1.7 3h15a2 2 0 0 0 1.7-3L13.7 4.9a2 2 0 0 0-3.4 0Z" />
      </svg>
    );
  }
  if (variant === "rozmowy") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.75">
      <path d="M12 3v2m0 14v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M3 12h2m14 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

export default function BlogCallout({
  variant,
  children,
}: {
  variant: Variant;
  children: React.ReactNode;
}) {
  return (
    <aside className={`blog-callout blog-callout--${variant}`} role="note">
      <div className="blog-callout__head">
        <span className="blog-callout__icon">
          <Icon variant={variant} />
        </span>
        <span className="blog-callout__label">{LABELS[variant]}</span>
      </div>
      <div className="blog-callout__body">{children}</div>
    </aside>
  );
}
