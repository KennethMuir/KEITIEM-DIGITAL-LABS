import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

const bookUrl = "https://www.amazon.com/dp/B0GX2T977H";
const pageUrl = "https://keitiemdigitallabs.com/books/being-black";
const coverUrl =
  "https://keitiemdigitallabs.com/images/being-black-neon-futures.jpg";

export const metadata: Metadata = {
  title: {
    absolute: "Being Black by Kenneth Muiruri | Official Book Page",
  },
  description:
    "Discover Being Black by Kenneth Muiruri, a dystopian coming-of-age fantasy about a colourless future, identity, freedom and the courage to be different. Available on Amazon Kindle and paperback.",
  keywords: [
    "Being Black",
    "Being Black book",
    "Kenneth Muiruri",
    "dystopian fantasy",
    "dystopian coming of age",
    "colourless world fiction",
    "identity and freedom novel",
    "science fiction and fantasy",
  ],
  alternates: {
    canonical: pageUrl,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  openGraph: {
    type: "book",
    url: pageUrl,
    siteName: "Being Black by Kenneth Muiruri",
    title: "Being Black by Kenneth Muiruri",
    description:
      "What if a world without colour was a world without freedom? Discover the dystopian coming-of-age story.",
    images: [
      {
        url: coverUrl,
        width: 1200,
        height: 1800,
        alt: "Being Black by Kenneth Muiruri — Neon Futures book cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Being Black by Kenneth Muiruri",
    description:
      "What if a world without colour was a world without freedom?",
    images: [coverUrl],
  },
};

const bookStructuredData = {
  "@context": "https://schema.org",
  "@type": "Book",
  "@id": `${pageUrl}#book`,
  name: "Being Black",
  author: {
    "@type": "Person",
    name: "Kenneth Muiruri",
  },
  image: coverUrl,
  url: pageUrl,
  sameAs: bookUrl,
  description:
    "Wambu discovers a world where colour has disappeared, differences are suppressed and an authority promises a perfect society built on order, uniformity and safety. As she discovers the power of colour, she questions the rules governing this strange society and confronts the meaning of freedom and identity.",
  genre: [
    "Science Fiction",
    "Fantasy",
    "Coming of Age",
    "Dystopian Fiction",
  ],
  inLanguage: "en",
  bookFormat: [
    "https://schema.org/EBook",
    "https://schema.org/Paperback",
  ],
};

export default function BeingBlackPage() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className={styles.topbar}>
        <a href="#home" className={styles.wordmark}>
          BEING <span>BLACK</span>
        </a>
        <span className={styles.topbarNote}>A NOVEL BY KENNETH MUIRURI</span>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>
            A DYSTOPIAN COMING-OF-AGE STORY
          </span>

          <h1>
            BEING
            <span className={styles.colourWord}>BLACK.</span>
          </h1>

          <p className={styles.author}>A NOVEL BY KENNETH MUIRURI</p>

          <p className={styles.tagline}>
            What if a world without colour was a world without freedom?
          </p>

          <p className={styles.intro}>
            In a future where colour has disappeared and differences are
            suppressed, one young woman must question the rules of a seemingly
            perfect society — and discover what freedom really means.
          </p>

          <div className={styles.heroActions}>
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Get the book on Amazon <span aria-hidden="true">↗</span>
            </a>
            <a href="#story" className={styles.secondaryButton}>
              Explore the story <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className={styles.heroMeta}>
            <span>KINDLE EDITION</span>
            <span className={styles.metaDot} />
            <span>PAPERBACK</span>
            <span className={styles.metaDot} />
            <span>AVAILABLE ON AMAZON</span>
          </div>
        </div>

        <div className={styles.coverStage}>
          <div className={styles.coverGlow} />
          <div className={styles.coverFrame}>
            <Image
              src="/images/being-black-neon-futures.jpg"
              alt="Being Black by Kenneth Muiruri — Neon Futures book cover"
              width={700}
              height={1050}
              priority
              sizes="(max-width: 760px) 75vw, 420px"
              className={styles.cover}
            />
          </div>
          <span className={styles.coverCaption}>A WORLD REIMAGINED.</span>
        </div>
      </section>

      <section className={styles.questionBand} id="story">
        <span className={styles.sectionLabel}>THE CENTRAL QUESTION</span>
        <h2>
          What happens when <span>difference becomes forbidden?</span>
        </h2>
        <p>
          What begins as a search for something missing becomes a challenge to
          an entire system.
        </p>
      </section>

      <section className={styles.storySection}>
        <div className={styles.storyHeading}>
          <span className={styles.sectionLabel}>INSIDE THE STORY</span>
          <h2>A world without colour.</h2>
          <p>
            A society built on the promise of perfection. A young woman
            discovering that the truth is far more complicated.
          </p>
        </div>

        <div className={styles.storyCopy}>
          <p>
            Wambu has never felt entirely at home in her own world. Surrounded
            by things she cannot have and struggling with feelings no one
            seems to understand, she finds refuge in her imagination.
          </p>

          <p>
            But when she unexpectedly finds herself in the Grey Future, she
            enters a world unlike anything she has ever known.
          </p>

          <p>
            Here, everything is controlled. Colour has disappeared,
            differences are suppressed, and the Authority promises its people
            a perfect society built on order, uniformity and safety.
          </p>

          <p>
            As Wambu discovers the power of colour, she begins to question the
            rules governing this strange society. Even those fighting for
            freedom must confront the danger of replacing one form of control
            with another.
          </p>
        </div>
      </section>

      <section className={styles.themesSection}>
        <span className={styles.sectionLabel}>MORE THAN A COLOURLESS WORLD</span>
        <h2>Ideas that stay with you.</h2>

        <div className={styles.themeGrid}>
          <article className={styles.themeCard}>
            <span>01</span>
            <h3>Identity</h3>
            <p>
              What makes us who we are when the world tries to define us?
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>02</span>
            <h3>Freedom</h3>
            <p>
              Can a society promise safety while taking away the freedom to
              choose?
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>03</span>
            <h3>Difference</h3>
            <p>
              What is lost when individuality is treated as a threat?
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>04</span>
            <h3>Resistance</h3>
            <p>
              What does it take to challenge a system built to silence
              questions?
            </p>
          </article>
        </div>
      </section>

      <section className={styles.authorSection}>
        <div className={styles.authorMark}>KM</div>
        <div>
          <span className={styles.sectionLabel}>THE AUTHOR</span>
          <h2>Kenneth Muiruri</h2>
          <p>
            Kenneth Muiruri is the author of <em>Being Black</em>, a
            speculative coming-of-age story exploring identity, freedom,
            difference and the meaning of a world without colour.
          </p>
        </div>
      </section>

      <section className={styles.purchaseSection} id="buy">
        <span className={styles.sectionLabel}>ENTER THE GREY FUTURE</span>
        <h2>
          Some worlds are built to keep you <span>from seeing.</span>
        </h2>
        <p>
          Discover Wambu&apos;s journey in <em>Being Black</em> by Kenneth
          Muiruri.
        </p>

        <div className={styles.purchaseActions}>
          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            Buy on Amazon <span aria-hidden="true">↗</span>
          </a>
          <span className={styles.purchaseNote}>
            Kindle and paperback editions available.
          </span>
        </div>
      </section>

      <footer className={styles.footer}>
        <a href="#home" className={styles.wordmark}>
          BEING <span>BLACK</span>
        </a>
        <span>© 2026 Kenneth Muiruri</span>
        <a href={bookUrl} target="_blank" rel="noopener noreferrer">
          Find the book on Amazon ↗
        </a>
      </footer>
    </main>
  );
}
