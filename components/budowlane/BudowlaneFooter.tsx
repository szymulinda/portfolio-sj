import Link from "next/link";
import { footer, site } from "@/lib/content";

/** Minimal footer for the budowlane landing - no site-wide nav links. */
export default function BudowlaneFooter() {
  return (
    <footer className="border-t border-[var(--line)]">
      <div className="page-wrap py-10 text-[0.95rem] text-[var(--text-subtle)]">
        <p>
          {footer.copyright}
          {" · "}
          <Link href="/polityka-prywatnosci" className="hover:text-[var(--accent)]">
            {footer.privacy}
          </Link>
          {" · "}
          <a href={`mailto:${site.email}`} className="hover:text-[var(--accent)]">
            {site.email}
          </a>
        </p>
      </div>
    </footer>
  );
}
