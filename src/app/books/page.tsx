import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const siteUrl = "https://keitiemdigitallabs.com";

export const metadata: Metadata = {
  title: "Books by Kenneth Muiruri | KEITIEM DIGITAL LABS",
  description:
    "Explore books by Kenneth Muiruri, including Being Black, a speculative coming-of-age story, and Falling Up, an epic fantasy adventure in The Ultimate Series.",
  alternates: {
    canonical: `${siteUrl}/books`,
  },
  openGraph: {
    title: "Books by Kenneth Muiruri",
    description:
      "Explore stories, ideas and new worlds through books by Kenneth Muiruri.",
    url: `${siteUrl}/books`,
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    images: ["/images/being-black-neon-futures.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Books by Kenneth Muiruri",
    description: "Explore stories, ideas and new worlds.",
    images: ["/images/being-black-neon-futures.jpg"],
  },
};

const books = [
  {
    title: "Being Black",
    author: "Kenneth Muiruri",
    category: "Speculative fiction · Coming of age",
    description:
      "In a future where colour has disappeared and difference is forbidden, one young woman begins to question the world she has been told is perfect.",
    cover: "/images/being-black-neon-futures.jpg",
    href: "/books/being-black",
    status: "Available now",
  },
  {
    title: "Falling Up",
    author: "Kenneth Muiruri",
    category: "Epic fantasy · The Ultimate Series",
    description:
      "When Jonathan returns from the woods with a mysterious presence and extraordinary abilities, he discovers that an ancient darkness threatens the world — and that his own destiny is bound to the fight.",
    cover: "/images/falling-up.avif",
    href: "/books/falling-up",
    status: "Kindle edition",
  },
  {
    title: "ABOMINABLE",
    author: "Kenneth Muiruri",
    category: "Christian-inspired adventure · Five-book series",
    description:
      "Follow Kira through a world of spiritual conflict, courage, faith and restoration in this five-book journey from darkness towards light.",
    cover: "/images/abominable-book-1.png",
    href: "/books/abominable",
    status: "Complete five-book series",
  },
  {
    title: "STRINGED DRUMS",
    author: "Kenneth Muiruri",
    category: "Poetry · Illustrated collection",
    description:
      "An illustrated collection of brave, relatable poetry exploring love, survival, difficult decisions, confusion and the experiences that shape our lives.",
    cover: "/images/stringed-drums.avif",
    href: "/books/stringed-drums",
    status: "Kindle edition",
  },
];

export default function BooksPage() {
  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link href="/" className={styles.wordmark}>
          KENNETH MUIRURI<span>.</span>
        </Link>
        <Link href="/" className={styles.backLink}>
          KEITIEM DIGITAL LABS ↗
        </Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>THE BOOKSHELF</span>
          <h1>
            Stories.
            <br />
            <span>Ideas.</span>
            <br />
            New worlds.
          </h1>
          <p>
            Explore books by Kenneth Muiruri. Stories that invite you to
            question, imagine and see the world a little differently.
          </p>
          <span className={styles.heroNote}>
            FICTION · IDEAS · IMAGINATION
          </span>
        </div>

        <div className={styles.heroArtwork} aria-hidden="true">
          <span className={styles.orbitOne} />
          <span className={styles.orbitTwo} />
          <span className={styles.artworkWord}>READ</span>
          <span className={styles.artworkCaption}>
            A WORLD OF POSSIBILITIES
          </span>
        </div>
      </section>

      <section className={styles.catalogue}>
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionLabel}>EXPLORE THE COLLECTION</span>
            <h2>The books.</h2>
          </div>
          <span className={styles.bookCount}>
            {String(books.length).padStart(2, "0")} TITLES
          </span>
        </div>

        <div className={styles.bookList}>
          {books.map((book, index) => (
            <article className={styles.bookCard} key={book.href}>
              <Link
                href={book.href}
                className={styles.coverLink}
                aria-label={`Explore ${book.title}`}
              >
                <div className={styles.coverStage}>
                  <Image
                    src={book.cover}
                    alt={`${book.title} by ${book.author}`}
                    fill
                    sizes="(max-width: 760px) 75vw, 360px"
                    className={styles.cover}
                  />
                </div>
              </Link>

              <div className={styles.bookInfo}>
                <span className={styles.bookNumber}>
                  BOOK {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.bookCategory}>{book.category}</span>
                <h3>{book.title}</h3>
                <p className={styles.bookAuthor}>By {book.author}</p>
                <p className={styles.bookDescription}>{book.description}</p>
                <span className={styles.bookStatus}>{book.status}</span>
                <Link href={book.href} className={styles.bookLink}>
                  Explore the book <span aria-hidden="true">↗</span>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.closing}>
        <span className={styles.sectionLabel}>MORE TO COME</span>
        <h2>Every book opens a different door.</h2>
        <p>
          This collection will grow as new stories and ideas find their way
          onto the page.
        </p>
        <Link href="/" className={styles.homeLink}>
          Back to KEITIEM DIGITAL LABS ↗
        </Link>
      </section>

      <footer className={styles.footer}>
        <Link href="/" className={styles.footerWordmark}>
          KEITIEM<span>.</span>
        </Link>
        <span>© 2026 Kenneth Muiruri</span>
        <Link href="/contact">Get in touch ↗</Link>
      </footer>
    </main>
  );
}