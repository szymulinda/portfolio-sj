import Link from "next/link";
import BlogAuthorPhoto from "@/components/blog/BlogAuthorPhoto";

export default function BlogAuthor() {
  return (
    <aside className="blog-author">
      <BlogAuthorPhoto size={64} />
      <div>
        <p className="blog-author__name">
          <Link href="/o-mnie">Szymon Jurkun</Link>
        </p>
        <p className="blog-author__bio">
          Robię strony i ustawiam wizytówki Google dla firm budowlanych w całej Polsce. Sam
          odbieram telefon.
        </p>
      </div>
    </aside>
  );
}
