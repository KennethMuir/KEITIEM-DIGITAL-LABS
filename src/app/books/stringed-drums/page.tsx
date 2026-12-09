import type { Metadata } from "next";
import Image from "next/image";
import styles from "./page.module.css";

const bookUrl =
  "https://www.amazon.com/dp/B08B6B6M2H?ref=author_qv_ov_kndl_dp_rw";
const authorUrl =
  "https://www.amazon.com/Kenneth-Muiruri/e/B07XC9Z897/ref=dp_byline_cont_ebooks_1";
const pageUrl = "https://keitiemdigitallabs.com/books/stringed-drums";
const coverUrl = "https://keitiemdigitallabs.com/images/stringed-drums.avif";

export const metadata: Metadata = {
  title: {
    absolute: "Stringed Drums by Kenneth Muiruri | Illustrated Poetry",
  },
  description:
    "Discover Stringed Drums by Kenneth Muiruri, an illustrated poetry collection about two socially strange beings finding each other, love, survival, difficult decisions and the human experience.",
  keywords: [
    "Stringed Drums",
    "Kenneth Muiruri",
    "illustrated poetry",
    "poetry collection",
    "poetry about love",
    "poetry about life",
    "Kindle poetry book",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "book",
    url: pageUrl,
    siteName: "STRINGED DRUMS by Kenneth Muiruri",
    title: "STRINGED DRUMS — Kenneth Muiruri",
    description:
      "An illustrated collection of poetry about love, survival, difficult decisions and the emotions that shape our lives.",
    images: [
      {
        url: coverUrl,
        alt: "Stringed Drums by Kenneth Muiruri — book cover",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "STRINGED DRUMS by Kenneth Muiruri",
    description:
      "An illustrated poetry collection about love, survival and the human experience.",
    images: [coverUrl],
  },
};

const bookStructuredData = {
  "@context": "https://schema.org",
  "@type": "Book",
  "@id": `${pageUrl}#book`,
  name: "STRINGED DRUMS",
  author: {
    "@type": "Person",
    name: "Kenneth Muiruri",
    url: authorUrl,
  },
  image: coverUrl,
  url: pageUrl,
  sameAs: bookUrl,
  description:
    "STRINGED DRUMS is a collection of poetry illustrated by the author about two socially strange beings finding each other. It also includes poetic advice on survival, love and as life goes, a description of troubles that we all experience along the way as we struggle to make the right decisions. These collections build a love story and will take you on a carousel ride of emotions one goes through when facing difficult decisions, the fire of a new found love, the beauty of confusion, the little things, the big things, and life in general. The poems in this collection are brave and relatable. The poems are based on Kenneth Muiruri's life experiences, torment, and recovery. Straight to the point, poetically.",
  genre: ["Poetry", "Love", "Life"],
  inLanguage: "en",
  bookFormat: "https://schema.org/EBook",
};

export default function StringedDrumsPage() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(bookStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className={styles.topbar}>
        <a href="/books" className={styles.wordmark}>
          KENNETH MUIRURI<span>.</span>
        </a>
        <a href="/books" className={styles.topbarLink}>
          ← THE BOOKSHELF
        </a>
      </header>

      <section className={styles.hero} id="home">
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>AN ILLUSTRATED POETRY COLLECTION</span>

          <h1>
            STRINGED
            <span className={styles.titleAccent}>DRUMS.</span>
          </h1>

          <p className={styles.author}>POETRY BY KENNETH MUIRURI</p>

          <p className={styles.tagline}>
            Two socially strange beings. One unexpected meeting. A thousand
            emotions in between.
          </p>

          <p className={styles.intro}>
            A collection of poems about finding each other, navigating the
            complications of love and making sense of the little and big things
            that make up a life.
          </p>

          <div className={styles.heroActions}>
            <a
              href={bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryButton}
            >
              Find it on Amazon <span aria-hidden="true">↗</span>
            </a>
            <a href="#collection" className={styles.secondaryButton}>
              Discover the collection <span aria-hidden="true">↓</span>
            </a>
          </div>

          <div className={styles.heroMeta}>
            <span>KINDLE EDITION</span>
            <span className={styles.metaDot} />
            <span>ILLUSTRATED POETRY</span>
            <span className={styles.metaDot} />
            <span>KENNETH MUIRURI</span>
          </div>
        </div>

        <div className={styles.coverStage}>
          <div className={styles.coverGlow} />
          <div className={styles.coverFrame}>
            <Image
              src="/images/stringed-drums.avif"
              alt="STRINGED DRUMS by Kenneth Muiruri — book cover"
              width={900}
              height={1350}
              priority
              sizes="(max-width: 760px) 75vw, 420px"
              className={styles.cover}
            />
          </div>
          <span className={styles.coverCaption}>
            WORDS THAT STRIKE A CHORD.
          </span>
        </div>
      </section>

      <section className={styles.opening} id="collection">
        <span className={styles.sectionLabel}>BETWEEN WORDS AND FEELING</span>
        <h2>
          Some things are difficult to say.
          <span> Poetry finds a way.</span>
        </h2>
        <p>
          Love, uncertainty, difficult choices, recovery and the unexpected
          beauty of being human — explored through brave, relatable poems
          illustrated by the author.
        </p>
      </section>

      <section className={styles.storySection}>
        <div className={styles.storyHeading}>
          <span className={styles.sectionLabel}>ABOUT THE COLLECTION</span>
          <h2>A love story told through poetry.</h2>
          <p>
            An emotional journey through the experiences that connect us,
            challenge us and change the way we see ourselves.
          </p>
        </div>

        <div className={styles.storyCopy}>
          <p>
            STRINGED DRUMS is a collection of poetry illustrated by the author
            about two socially strange beings finding each other.
          </p>

          <p>
            It also includes poetic advice on survival, love and as life goes,
            a description of troubles that we all experience along the way as
            we struggle to make the right decisions.
          </p>

          <p>
            These collections build a love story and will take you on a
            carousel ride of emotions one goes through when facing difficult
            decisions, the fire of a new found love, the beauty of confusion,
            the little things, the big things, and life in general.
          </p>

          <p>
            The poems in this collection are brave and relatable.
          </p>

          <p>
            The poems are based on Kenneth Muiruri&apos;s life experiences,
            torment, and recovery. Straight to the point, poetically.
          </p>
        </div>
      </section>

      <section className={styles.themesSection}>
        <span className={styles.sectionLabel}>THE MANY NOTES OF LIFE</span>
        <h2>Every feeling has its own rhythm.</h2>

        <div className={styles.themeGrid}>
          <article className={styles.themeCard}>
            <span>01</span>
            <h3>Love</h3>
            <p>
              The fire of a new-found love and the unexpected ways people find
              one another.
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>02</span>
            <h3>Survival</h3>
            <p>
              Reflections and poetic advice for navigating the troubles life
              places along the way.
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>03</span>
            <h3>Decisions</h3>
            <p>
              The difficult choices, uncertainty and beauty of confusion that
              shape our journeys.
            </p>
          </article>

          <article className={styles.themeCard}>
            <span>04</span>
            <h3>Recovery</h3>
            <p>
              Life experiences, torment and the process of finding a way
              forward.
            </p>
          </article>
        </div>
      </section>

      <section className={styles.authorSection}>
        <div className={styles.authorMark}>KM</div>
        <div className={styles.authorCopy}>
          <span className={styles.sectionLabel}>THE AUTHOR AND ILLUSTRATOR</span>
          <h2>Kenneth Muiruri</h2>
          <p>
            In STRINGED DRUMS, Kenneth Muiruri brings together poetry and
            illustration in a collection shaped by personal experiences,
            emotion, love, torment and recovery.
          </p>
          <a
            href={authorUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.authorLink}
          >
            Explore more books by Kenneth Muiruri <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <section className={styles.purchaseSection} id="buy">
        <span className={styles.sectionLabel}>LET THE WORDS FIND YOU</span>
        <h2>
          Find your rhythm.
          <span> Read STRINGED DRUMS.</span>
        </h2>
        <p>
          Discover STRINGED DRUMS by Kenneth Muiruri, available as a Kindle
          edition on Amazon.
        </p>

        <a
          href={bookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.primaryButton}
        >
          Get STRINGED DRUMS on Amazon <span aria-hidden="true">↗</span>
        </a>

        <a href="/books" className={styles.backToBooks}>
          Explore all books by Kenneth Muiruri
        </a>
      </section>

      <footer className={styles.footer}>
        <a href="#home" className={styles.wordmark}>
          STRINGED DRUMS<span>.</span>
        </a>
        <span>© 2026 Kenneth Muiruri</span>
        <a href={bookUrl} target="_blank" rel="noopener noreferrer">
          Find the book on Amazon ↗
        </a>
      </footer>
    </main>
  );
}