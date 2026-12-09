import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

const bookUrl =
  "https://www.amazon.com/Falling-Up-Ultimate-Kenneth-Muiruri-ebook/dp/B0DV4X9P92";
const authorUrl =
  "https://www.amazon.com/Kenneth-Muiruri/e/B07XC9Z897/ref=dp_byline_cont_ebooks_1";
const seriesUrl =
  "https://www.amazon.com/dp/B0DVGXVDKF?binding=kindle_edition&ref=dbs_dp_rwt_sb_pc_tkin";
const pageUrl = "https://keitiemdigitallabs.com/books/falling-up";
const coverUrl = "https://keitiemdigitallabs.com/images/falling-up.avif";

export const metadata: Metadata = {
  title: {
    absolute: "Falling Up (The Ultimate Series) by Kenneth Muiruri",
  },
  description:
    "Discover Falling Up by Kenneth Muiruri, an epic fantasy adventure about Jonathan, a mysterious presence named Oe, an ancient darkness and the courage to rise with purpose.",
  keywords: [
    "Falling Up",
    "Falling Up The Ultimate Series",
    "Kenneth Muiruri",
    "Jonathan and Oe",
    "epic fantasy",
    "fantasy adventure",
    "fantasy Kindle book",
    "The Ultimate Series",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "book",
    url: pageUrl,
    siteName: "Falling Up by Kenneth Muiruri",
    title: "Falling Up (The Ultimate Series)",
    description:
      "What if your greatest fall was the first step toward rising to your true destiny?",
    images: [
      {
        url: coverUrl,
        alt: "Falling Up by Kenneth Muiruri — The Ultimate Series book cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Falling Up by Kenneth Muiruri",
    description:
      "An epic journey of courage, redemption and the relentless pursuit of light.",
    images: [coverUrl],
  },
};

const bookStructuredData = {
  "@context": "https://schema.org",
  "@type": "Book",
  "@id": `${pageUrl}#book`,
  name: "Falling Up",
  author: {
    "@type": "Person",
    name: "Kenneth Muiruri",
    url: authorUrl,
  },
  image: coverUrl,
  url: pageUrl,
  sameAs: bookUrl,
  description:
    "When Jonathan disappears into the woods, he returns with extraordinary abilities and a mysterious presence named Oe. As an ancient darkness threatens the world, Jonathan must uncover his past and embrace his role in a battle for existence.",
  genre: ["Fantasy", "Epic Fantasy", "Adventure", "Speculative Fiction"],
  inLanguage: "en",
  bookFormat: "https://schema.org/EBook",
  isPartOf: {
    "@type": "CreativeWorkSeries",
    name: "The Ultimate Series",
    url: seriesUrl,
  },
};

export default function FallingUpPage() {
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
          FALLING <span>UP.</span>
        </a>
        <a href="/books" className={styles.topbarNote}>
          ← THE BOOKSHELF
        </a>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>THE ULTIMATE SERIES</span>

          <h1>
            FALLING
            <span className={styles.titleAccent}>UP.</span>
          </h1>

          <p className={styles.author}>A NOVEL BY KENNETH MUIRURI</p>

          <p className={styles.tagline}>
            What if your greatest fall was the first step toward rising to
            your true destiny?
          </p>

          <p className={styles.intro}>
            When Jonathan disappears into the woods, no one expects him to
            return — let alone with unmatched abilities and a mysterious
            presence only he can see. His return marks the beginning of a
            journey far greater than he could have imagined.
          </p>

          <div className={styles.heroActions}>
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Get it on Amazon <span aria-hidden="true">↗</span>
            </a>
            <a href="#story" className={styles.secondaryButton}>
              Discover the story <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className={styles.heroMeta}>
            <span>KINDLE EDITION</span>
            <span className={styles.metaDot} />
            <span>THE ULTIMATE SERIES</span>
            <span className={styles.metaDot} />
            <span>AVAILABLE ON AMAZON</span>
          </div>
        </div>

        <div className={styles.coverStage}>
          <div className={styles.coverGlow} />
          <div className={styles.coverFrame}>
            <Image
              src="/images/falling-up.avif"
              alt="Falling Up by Kenneth Muiruri — The Ultimate Series book cover"
              width={900}
              height={1350}
              priority
              sizes="(max-width: 760px) 75vw, 420px"
              className={styles.cover}
            />
          </div>
          <span className={styles.coverCaption}>
            THE FALL IS NOT THE END.
          </span>
        </div>
      </section>

      <section className={styles.questionBand} id="story">
        <span className={styles.sectionLabel}>THE JOURNEY BEGINS</span>
        <h2>
          Sometimes you have to <span>fall</span> before you can rise.
        </h2>
        <p>
          A mysterious return. An ancient darkness. A destiny that reaches
          beyond everything Jonathan thought he knew.
        </p>
      </section>

      <section className={styles.storySection}>
        <div className={styles.storyHeading}>
          <span className={styles.sectionLabel}>THE STORY</span>
          <h2>A world on the edge of darkness.</h2>
          <p>
            One young man. One mysterious presence. A battle that will test
            the limits of courage, faith and purpose.
          </p>
        </div>

        <div className={styles.storyCopy}>
          <p>
            When Jonathan disappears into the woods, no one expects him to
            return. But he does — changed, carrying unmatched abilities and
            accompanied by Oe, a mysterious presence only he can see.
          </p>

          <p>
            His reappearance is only the beginning. The world is unraveling,
            threatened by an ancient darkness intent on consuming everything.
            Forces beyond comprehension are moving, and Jonathan finds
            himself drawn into a conflict much larger than his own life.
          </p>

          <p>
            Guided by the light and armed with the Blade, he must confront
            what is coming, uncover the truth of his past and accept the role
            he has been given in a battle for existence itself.
          </p>

          <p>
            As he rises — defying gravity, destiny and doubt — Jonathan
            discovers that true power is not found in resisting every fall,
            but in rising with purpose.
          </p>
        </div>
      </section>

      <section className={styles.themesSection}>
        <span className={styles.sectionLabel}>BEYOND THE BATTLE</span>
        <h2>A journey shaped by more than power.</h2>

        <div className={styles.themeGrid}>
          <article className={styles.themeCard}>
            <span>01</span>
            <h3>Destiny</h3>
            <p>
              What happens when the path ahead is greater than anything you
              imagined?
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>02</span>
            <h3>Courage</h3>
            <p>
              Facing forces beyond comprehension takes more than extraordinary
              abilities.
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>03</span>
            <h3>Redemption</h3>
            <p>
              The past holds answers, but discovering them may change
              everything.
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>04</span>
            <h3>Purpose</h3>
            <p>
              True strength comes from learning how to rise with purpose.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.seriesSection}>
        <div className={styles.seriesMark}>THE<br />ULTIMATE<br />SERIES</div>
        <div className={styles.seriesCopy}>
          <span className={styles.sectionLabel}>EXPLORE THE SERIES</span>
          <h2>The story continues beyond the first page.</h2>
          <p>
            Discover <em>Falling Up</em>, part of The Ultimate Series by
            Kenneth Muiruri.
          </p>
          <a
            href={seriesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.seriesLink}
          >
            Explore The Ultimate Series <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className={styles.authorSection}>
        <div className={styles.authorMark}>KM</div>
        <div>
          <span className={styles.sectionLabel}>THE AUTHOR</span>
          <h2>Kenneth Muiruri</h2>
          <p>
            Kenneth Muiruri is the author of <em>Falling Up</em> and
            <em> Being Black</em>. His stories explore imagination, identity,
            purpose and the worlds that shape the human experience.
          </p>
          <a
            href={authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.authorLink}
          >
            More by Kenneth Muiruri <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className={styles.purchaseSection} id="buy">
        <span className={styles.sectionLabel}>YOUR NEXT ADVENTURE</span>
        <h2>
          The fall is only the beginning. <span>Rise.</span>
        </h2>
        <p>
          Enter the world of <em>Falling Up</em> by Kenneth Muiruri.
          Available as a Kindle edition on Amazon.
        </p>

        <div className={styles.purchaseActions}>
          <a
            href={bookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.primaryButton}
          >
            Get Falling Up on Amazon <span aria-hidden="true">↗</span>
          </a>
        </div>
        <a
          href="/books"
          className={styles.backToBooks}
        >
          Explore all books by Kenneth Muiruri
        </a>
      </section>

      <footer className={styles.footer}>
        <a href="#home" className={styles.wordmark}>
          FALLING <span>UP.</span>
        </a>
        <span>© 2026 Kenneth Muiruri</span>
        <a href={bookUrl} target="_blank" rel="noopener noreferrer">
          Find the book on Amazon ↗
        </a>
      </footer>
    </main>
  );
}