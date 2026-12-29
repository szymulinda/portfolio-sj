import fs from "node:fs";
import path from "node:path";
import { WARUNKI_PLACEHOLDER } from "@/lib/zlecenia-config";

const TERMS_FILE_PATH = path.join(process.cwd(), "content", "warunki-zlecenia.md");
const GOOGLE_LOGO_PATH = path.join(process.cwd(), "public", "zlecenia", "google.svg");

export function readWarunkiContent(): string {
  try {
    return fs.readFileSync(TERMS_FILE_PATH, "utf8").trim();
  } catch {
    return WARUNKI_PLACEHOLDER;
  }
}

export function isWarunkiReady(): boolean {
  const content = readWarunkiContent();
  return content.length > 0 && content !== WARUNKI_PLACEHOLDER;
}

export function hasGoogleReviewLogo(): boolean {
  return fs.existsSync(GOOGLE_LOGO_PATH);
}
