import Link from "next/link";
import { ZLECENIA_COPY } from "@/lib/zlecenia-config";

type ZleceniaFooterProps = {
  withTopBorder?: boolean;
  withMobileBarPadding?: boolean;
  rozmowaStyle?: boolean;
};

export function ZleceniaFooter({
  withTopBorder = false,
  withMobileBarPadding = false,
  rozmowaStyle = false,
}: ZleceniaFooterProps) {
  const f = ZLECENIA_COPY.footer;
  const classes = [
    "zlecenia-footer",
    withTopBorder ? "zlecenia-footer--border" : "",
    withMobileBarPadding ? "zlecenia-footer--mobile-bar" : "",
    rozmowaStyle ? "zlecenia-footer--rozmowa" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <footer className={classes}>
      <div className="zlecenia-footer__links">
        <span>{f.copyright}</span>
        <a href={`mailto:${f.email}`}>{f.email}</a>
        <Link href={f.privacyHref}>{f.privacyLabel}</Link>
        <Link href={f.termsHref}>{f.termsLabel}</Link>
      </div>
    </footer>
  );
}
