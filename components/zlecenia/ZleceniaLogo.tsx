import Link from "next/link";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";

export function ZleceniaLogo({ asLink = true }: { asLink?: boolean }) {
  const content = (
    <>
      {ZLECENIA_COPY.brandName}
      <span className="zlecenia-logo__dot">.</span>
    </>
  );

  if (!asLink) {
    return <span className="zlecenia-logo">{content}</span>;
  }

  return (
    <Link
      href="/zlecenia-z-google"
      className="zlecenia-logo"
      aria-label="Szymon Jurkun - Zlecenia z Google"
    >
      {content}
    </Link>
  );
}
