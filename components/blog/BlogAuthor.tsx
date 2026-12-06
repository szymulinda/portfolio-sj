import Link from "next/link";

export default function BlogAuthor() {
  return (
    <aside className="blog-author">
      <span className="blog-meta__avatar" aria-hidden>
        SJ
      </span>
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
