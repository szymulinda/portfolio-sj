import { BlogP } from "@/components/blog/BlogProse";
import { stronyBudowlane } from "@/lib/pages/strony-budowlane";

/** Shared ATB proof paragraph - data from strony-budowlane.ts only. */
export default function AtbProofSentence() {
  return <BlogP>{stronyBudowlane.atbProofSentence}</BlogP>;
}
