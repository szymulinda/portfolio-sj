"use client";

import { useEffect, useState } from "react";

export default function BlogTableOfContents({
  items,
  variant,
}: {
  items: { id: string; title: string }[];
  variant: "desktop" | "mobile";
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (items.length === 0) return;

    const elements = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [items]);

  if (items.length < 2) return null;

  const list = (
    <ol className="blog-toc__list">
      {items.map((item, index) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            className={`blog-toc__link ${active === item.id ? "is-active" : ""}`}
            onClick={() => setOpen(false)}
          >
            <span className="blog-toc__num">{String(index + 1).padStart(2, "0")}</span>
            <span>{item.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  if (variant === "mobile") {
    return (
      <nav className="blog-toc blog-toc--mobile" aria-label="Spis treści">
        <button
          type="button"
          className="blog-toc__toggle"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          Spis treści
          <span aria-hidden>{open ? "−" : "+"}</span>
        </button>
        {open ? list : null}
      </nav>
    );
  }

  return (
    <nav className="blog-toc blog-toc--desktop" aria-label="Spis treści">
      <p className="blog-toc__heading">Spis treści</p>
      {list}
    </nav>
  );
}
