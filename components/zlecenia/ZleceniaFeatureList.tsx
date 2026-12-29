import { getVisibleFeatures } from "@/lib/zlecenia-config";
import { CheckIcon } from "@/components/zlecenia/ZleceniaIcons";

type ZleceniaFeatureListProps = {
  variant?: "main" | "film";
};

export function ZleceniaFeatureList({
  variant = "main",
}: ZleceniaFeatureListProps) {
  const features = getVisibleFeatures();
  const listClass =
    variant === "main" ? "zlecenia-price-features" : "zlecenia-features-grid";
  const itemClass =
    variant === "film"
      ? "zlecenia-feature-item zlecenia-feature-item--film"
      : "zlecenia-feature-item";

  return (
    <ul className={listClass}>
      {features.map((feature) => (
        <li key={feature.text} className={itemClass}>
          <span className="zlecenia-check-circle" aria-hidden="true">
            <CheckIcon size={14} />
          </span>
          <span>{feature.text}</span>
        </li>
      ))}
    </ul>
  );
}
