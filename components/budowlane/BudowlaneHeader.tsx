import BrandLogo from "@/components/BrandLogo";

/** Logo-only top bar for the budowlane landing (no menu links). */
export default function BudowlaneHeader() {
  return (
    <header className="budowlane-site-header site-header sticky top-0 z-30 border-b border-transparent bg-[color-mix(in_srgb,var(--bg)_88%,transparent)] backdrop-blur-[10px]">
      <div className="page-wrap flex h-16 items-center md:h-[72px]">
        <BrandLogo />
      </div>
    </header>
  );
}
