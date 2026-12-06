import Image from "next/image";

const SRC = "/szymon-portret.webp";

export default function BlogAuthorPhoto({
  size,
}: {
  size: 40 | 64;
}) {
  return (
    <span className={`blog-author-photo blog-author-photo--${size}`}>
      <Image
        src={SRC}
        alt="Szymon Jurkun"
        width={size}
        height={size}
        sizes={`${size}px`}
        // Meta bar is above the fold; author note can stay lazy.
        priority={size === 40}
        className="blog-author-photo__img"
      />
    </span>
  );
}
