import Image from "next/image";
import { REVIEWS, ZLECENIA_COPY } from "@/lib/zlecenia-config";
import { getGoogleReviewLogoSrc } from "@/lib/zlecenia-terms";
import { StarIcon } from "@/components/zlecenia/ZleceniaIcons";

export function ZleceniaReviews() {
  const googleLogoSrc = getGoogleReviewLogoSrc();

  return (
    <div className="zlecenia-reviews">
      {REVIEWS.map((review) => (
        <article key={review.name} className="zlecenia-review-card">
          <div>
            <div
              className="zlecenia-review-stars"
              aria-label={ZLECENIA_COPY.starsAriaLabel}
              role="img"
            >
              <StarIcon size={26} />
              <StarIcon size={26} />
              <StarIcon size={26} />
              <StarIcon size={26} />
              <StarIcon size={26} />
            </div>
            <p className="zlecenia-review-quote">&ldquo;{review.text}&rdquo;</p>
          </div>

          <div className="zlecenia-review-bottom">
            <div>
              <div
                style={{
                  fontWeight: 700,
                  fontSize: "16px",
                  lineHeight: 1.3,
                  color: "#3F3F46",
                }}
              >
                {review.name}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  lineHeight: 1.3,
                  color: "#71717A",
                  marginTop: "2px",
                }}
              >
                {review.date}
              </div>
            </div>

            {googleLogoSrc ? (
              <Image
                src={googleLogoSrc}
                alt="Google"
                width={72}
                height={26}
                unoptimized={googleLogoSrc.endsWith(".svg")}
                style={{ width: "72px", height: "26px", objectFit: "contain" }}
              />
            ) : (
              <span
                style={{
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "#71717A",
                }}
              >
                {ZLECENIA_COPY.googleFallbackLabel}
              </span>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
