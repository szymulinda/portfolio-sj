import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./zlecenia.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "latin-ext"],
  weight: ["400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zlecenia z Google - Szymon Jurkun",
    template: "%s - Szymon Jurkun",
  },
  description:
    "Więcej zleceń z Google dla firm budowlanych: strona, wizytówka i opinie za 990 zł miesięcznie.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function ZleceniaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${plusJakartaSans.className} zlecenia-root`}>
      {children}
    </div>
  );
}
