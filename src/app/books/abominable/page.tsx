import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./page.module.css";

const siteUrl = "https://keitiemdigitallabs.com";
const pageUrl = `${siteUrl}/books/abominable`;
const authorUrl =
  "https://www.amazon.com/Kenneth-Muiruri/e/B07XC9Z897/ref=dp_byline_cont_ebooks_1";
const seriesUrl =
  "https://www.amazon.com/dp/B0HRQBSK36?binding=kindle_edition&ref=dbs_dp_rwt_sb_pc_tkin";

export const metadata: Metadata = {
  title: {
    absolute: "ABOMINABLE: The Five-Book Series by Kenneth Muiruri",
  },
  description:
    "Discover ABOMINABLE, a five-book Christian-inspired adventure series by Kenneth Muiruri. Follow Kira's journey through spiritual conflict, courage, faith, restoration and the triumph of light.",
  keywords: [
    "ABOMINABLE series",
    "Kenneth Muiruri",
    "The Armour of the Unseen",
    "The Battle for the Light",
    "The Return of the Light",
    "The Gathering of Shadows",
    "No Longer Abominable",
    "Christian-inspired fantasy",
    "Christian adventure books",
    "Kira and Mumbi",
  ],
  alternates: {
    canonical: pageUrl,
  },
  openGraph: {
    type: "website",
    url: pageUrl,
    siteName: "Kenneth Muiruri Books",
    title: "ABOMINABLE — A Five-Book Series",
    description:
      "Five books. One extraordinary journey from darkness towards restoration and light.",
    images: [
      {
        url: `${siteUrl}/images/abominable-book-1.png`,
        alt: "The Armour of the Unseen, ABOMINABLE Book 1",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ABOMINABLE — A Five-Book Series",
    description:
      "Follow Kira's extraordinary journey through all five books of ABOMINABLE.",
    images: [`${siteUrl}/images/abominable-book-1.png`],
  },
};

const books = [
  {
    number: 1,
    title: "The Armour of the Unseen",
    subtitle: "ABOMINABLE · BOOK ONE",
    cover: "/images/abominable-book-1.png",
    amazon: "https://www.amazon.com/dp/B0HRMH5N4C?ref=author_qv_ov_kndl_dp_rw",
    description: [
      "In a world where everything is dull, colourless and governed by unquestioned traditions, fourteen-year-old Kira has never quite belonged. While everyone around her follows the same customs, dresses alike and bows before mysterious idols believed to protect their homes and families, Kira dares to ask questions. She wears bright colours, loves adventure and refuses to pretend that she believes something simply because everyone else does.",
      "Her greatest offence is her refusal to bow to the idols. Kira believes that the true Creator must be far greater than anything human hands could make, and she sees no reason to worship objects that cannot even defend themselves. Her outspoken challenges anger influential people who regard her questions as a threat to the traditions that have governed their society for generations. Soon, a group of men begins plotting to silence her permanently.",
      "But Kira is not entirely alone.",
      "A mysterious, invisible voice named Mumbi enters her life, becoming the friend and guide she never knew she needed. Calm, wise and often humorous, Mumbi encourages her curiosity, helps her discover forgotten places and teaches her to trust what she knows to be right. Although Kira cannot see him, everything he guides her towards seems to lead to something worthwhile.",
      "One night, Mumbi directs her to an old building where an elderly man has been expecting her. There, Kira discovers a forgotten history that changes everything she thought she knew about her world. Ancient records reveal that the land was once filled with light, peace and harmony until a powerful spirit deceived a great king into introducing idols and demanding that everyone worship them. Through fear, greed and the desire for power, the king surrendered his authority to the spirit, and darkness gradually spread across the land.",
      "The old man explains that the spirit still manipulates people, feeding on their submission and keeping generations trapped in deception. Kira learns that the people themselves are not necessarily her enemies, but that something far more dangerous is working through them.",
      "Then comes an extraordinary revelation. There is an invisible armour, together with a powerful sword, that can be found by those who sincerely pursue truth, righteousness, faith, peace and love. Countless suits of armour exist throughout the land, yet most people have forgotten they are there.",
      "Kira is given her own armour and sword, but accepting the responsibility that comes with them proves far more difficult than she imagined. The armour is incredibly heavy, and learning to carry it requires patience, discipline and courage. She must also understand that the real enemy is not the people deceived by darkness, but the spirit controlling them.",
      "As her training begins, Kira struggles with the enormity of what lies ahead. She is only fourteen, after all. She misses her family, her beloved cats and the ordinary comforts of home. She wants to be comfortable, to rest and to enjoy being a girl rather than carrying the burden of an ancient battle.",
      "But one night, she makes a decision that could cost her dearly. Finding the armour too uncomfortable, she removes it before going to sleep, believing she will be safe inside the old building.",
      "That night, a terrifying nightmare reveals just how vulnerable she has made herself.",
      "As Kira awakens in terror, she is left wondering whether the creature that pursued her was merely a nightmare or whether something from the darkness has found a way to reach her.",
      "She has discovered the enemy. She has been given the armour. But has she understood what it truly means to wear it?",
      "The battle for the land has not yet begun, and Kira is about to discover that the greatest danger may come when she least expects it.",
      "Some battles begin with a sword. Others begin with the courage to ask why.",
    ],
  },
  {
    number: 2,
    title: "The Battle for the Light",
    subtitle: "ABOMINABLE · BOOK TWO",
    cover: "/images/abominable-book-2.png",
    amazon: "https://www.amazon.com/dp/B0HRRFJMKR?ref=author_qv_ov_kndl_dp_rw",
    description: [
      "Discovering the truth was only the beginning. Fighting for it is another matter entirely.",
      "Kira's world has changed. What began as a refusal to follow customs she could not accept has become a journey into a hidden struggle between light and darkness.",
      "Now she must understand the true meaning of the unseen armour and the responsibility that comes with wearing it. The sword and armour are not simply extraordinary objects. They represent something deeper: the righteousness, faith, truth, peace and love that the land has gradually lost.",
      "But knowing what is right does not make the journey easy.",
      "As Kira learns more about the darkness controlling the land, she begins to understand that the battle cannot be won by courage alone. People must rediscover the truth for themselves, and those who have lived under deception for generations will not all welcome change.",
      "With Mumbi beside her, Kira must face difficult choices, learn from her mistakes and discover what it truly means to stand for the light.",
      "The enemy is powerful, the people are divided, and the struggle is far from over.",
      "Can one young girl help a land remember the light it has forgotten?",
      "ABOMINABLE: THE BATTLE FOR THE LIGHT is the second book in the ABOMINABLE series, continuing Kira's extraordinary journey through a world where the greatest battles are fought not only against darkness, but also for the hearts and choices of those living beneath it.",
    ],
  },
  {
    number: 3,
    title: "The Return of the Light",
    subtitle: "ABOMINABLE · BOOK THREE",
    cover: "/images/abominable-book-3.jpg",
    amazon: "https://www.amazon.com/dp/B0HS8TTTF2?ref=author_qv_ov_kndl_dp_rw",
    description: [
      "The light can return. But will the darkness allow it?",
      "The struggle against darkness has entered a new stage. Kira now understands that restoring the land requires more than confronting the spirit behind its suffering. The people themselves must rediscover the truth and embrace the values they have lost.",
      "As she travels through communities shaped by fear, deception and forgotten beliefs, Kira seeks to help people reclaim what once gave their land its light: righteousness, faith, truth, peace and love.",
      "But change is never welcomed by everyone.",
      "Some begin to listen and question what they have always believed. Others resist, fearing what the return of the light might mean for the lives and authority they have built upon the old ways. Kira discovers that every step towards restoration brings new challenges, and that those who choose the light may need courage of their own.",
      "With the help of those willing to stand for what is right, Kira begins uncovering secrets that could change the course of the entire struggle. An important discovery reveals the existence of a surviving stronghold of darkness in the north.",
      "The enemy has not been defeated.",
      "And now the spirits know that their secrets have been uncovered.",
      "As they prepare to strike back, Kira and those who have joined her must face the possibility that the greatest battle is still ahead.",
      "The light is returning. But the darkness is preparing for war.",
      "ABOMINABLE: THE RETURN OF THE LIGHT is the third book in the five-book ABOMINABLE series, a story of restoration, courage, faith and the determination to bring hope back to a land held captive by darkness.",
    ],
  },
  {
    number: 4,
    title: "The Gathering of Shadows",
    subtitle: "ABOMINABLE · BOOK FOUR",
    cover: "/images/abominable-book-4.png",
    amazon: "https://www.amazon.com/dp/B0HSRDZSZ5?ref=author_qv_ov_kndl_dp_rw",
    description: [
      "The light is returning, but the darkness is not ready to surrender.",
      "After years of fear, division and spiritual oppression, communities are beginning to rebuild their lives. Families are finding hope, the land is recovering, and people are rediscovering truths they had long forgotten. But far beyond the city, an ancient stronghold remains—a gathering place for those determined to preserve their influence over the people.",
      "At fourteen, Kira has already witnessed the power of truth and the courage it takes to stand against deeply rooted beliefs. Yet she is about to discover that restoring a broken land is not the end of the struggle. The forces that once controlled the people are preparing another assault, exploiting family disagreements, inherited fears and the authority parents hold over their children.",
      "As opposition grows, Kira must learn to lead with patience, encourage others without creating division, and help families stand together even when their beliefs differ. With Mumbi guiding her and the six Light Helpers assisting in the work, she faces a challenge that will test the faith, courage and unity of everyone involved.",
      "The journey leads towards the stronghold, where the remaining opposition has gathered for a final confrontation. But the outcome will reveal a truth greater than the strength of any enemy: no power can stand against the authority of the Creator.",
      "ABOMINABLE: The Gathering of Shadows is a captivating Christian-inspired adventure about faith, spiritual conflict, courage, family, restoration and the triumph of truth over fear. Through Kira's journey, readers are reminded that genuine change requires patience, humility, responsibility and the courage to do what is right.",
      "The shadows may gather, but they cannot overcome the light.",
    ],
  },
  {
    number: 5,
    title: "No Longer Abominable",
    subtitle: "ABOMINABLE · BOOK FIVE",
    cover: "/images/abominable-book-5.png",
    amazon: "https://www.amazon.com/dp/B0H1291RC7?ref=author_qv_ov_kndl_dp_rw",
    description: [
      "A land once condemned. A people in need of restoration. A truth powerful enough to change generations.",
      "The darkness has been challenged, but the journey towards lasting restoration is far from over.",
      "Fourteen-year-old Kira has witnessed the suffering caused by spiritual oppression, fear and deeply rooted beliefs. As the land begins to recover, she continues helping people rediscover the truth, rebuild their communities and overcome the divisions that have kept them apart. Yet the struggle demands more than courage. It requires patience, humility, faith and the willingness to stand for what is right without abandoning love and family.",
      "With Mumbi guiding her and the six Light Helpers serving under His authority, Kira faces the remaining opposition and witnesses the power of the Creator over the forces that once seemed impossible to overcome. Along the way, she learns profound lessons about prayer, repentance, the sacrifice of Jesus Christ and what it truly means to approach God.",
      "But Kira's journey does not end with the restoration of the land.",
      "Fifty years later, her reputation has spread across the world. Known for delivering words that come to pass, she stands before the president of Kenya with a message that challenges his use of power and calls him to repentance. His response sets in motion a remarkable transformation, revealing the importance of humility, righteousness and responsible leadership.",
      "From the restoration of a broken land to the future of an entire nation, ABOMINABLE: NO LONGER ABOMINABLE explores the enduring power of faith, truth and obedience to the Creator.",
      "A compelling Christian-inspired story of spiritual conflict, family, restoration, prophecy and leadership, this book reminds readers that true victory is not merely the defeat of darkness. It is the transformation of hearts, the restoration of lives and the choice to live in a way that pleases God.",
      "What was once abominable can become pleasant again when truth prevails and the Creator restores what was lost.",
    ],
  },
];

const seriesStructuredData = {
  "@context": "https://schema.org",
  "@type": "BookSeries",
  "@id": `${pageUrl}#series`,
  name: "ABOMINABLE",
  author: {
    "@type": "Person",
    name: "Kenneth Muiruri",
    url: authorUrl,
  },
  url: pageUrl,
  sameAs: seriesUrl,
  numberOfBooks: 5,
  hasPart: books.map((book) => ({
    "@type": "Book",
    name: book.title,
    position: book.number,
    image: `${siteUrl}${book.cover}`,
    url: book.amazon,
    author: {
      "@type": "Person",
      name: "Kenneth Muiruri",
      url: authorUrl,
    },
  })),
};

export default function AbominableSeriesPage() {
  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(seriesStructuredData).replace(/</g, "\\u003c"),
        }}
      />

      <header className={styles.topbar}>
        <Link href="/books" className={styles.wordmark}>
          KENNETH MUIRURI<span>.</span>
        </Link>
        <Link href="/books" className={styles.topbarNote}>
          ← THE BOOKSHELF
        </Link>
      </header>

      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.eyebrow}>A FIVE-BOOK ADVENTURE</span>
          <h1>
            ABO<span>MINABLE.</span>
          </h1>
          <p className={styles.heroLead}>
            Five books. One extraordinary journey from darkness towards
            restoration and light.
          </p>
          <p className={styles.heroDescription}>
            Follow Kira as she questions the world around her, discovers the
            unseen armour and confronts the forces that have kept a land
            trapped in fear and deception.
          </p>
          <div className={styles.heroActions}>
            <a href={seriesUrl} target="_blank" rel="noreferrer" className={styles.primaryButton}>
              Explore the series on Amazon ↗
            </a>
            <a href="#books" className={styles.secondaryButton}>
              Discover all five books ↓
            </a>
          </div>
          <span className={styles.heroNote}>FAITH · COURAGE · TRUTH · RESTORATION</span>
        </div>

        <div className={styles.heroArtwork}>
          <div className={styles.coverStack}>
            <div className={`${styles.stackCover} ${styles.stackCoverBack}`}>
              <Image src="/images/abominable-book-4.png" alt="The Gathering of Shadows cover" fill sizes="180px" />
            </div>
            <div className={`${styles.stackCover} ${styles.stackCoverMiddle}`}>
              <Image src="/images/abominable-book-2.png" alt="The Battle for the Light cover" fill sizes="180px" />
            </div>
            <div className={`${styles.stackCover} ${styles.stackCoverFront}`}>
              <Image src="/images/abominable-book-1.png" alt="The Armour of the Unseen cover" fill sizes="220px" priority />
            </div>
          </div>
          <span className={styles.artworkCaption}>THE ABOMINABLE SERIES</span>
        </div>
      </section>

      <section className={styles.seriesIntro}>
        <span className={styles.sectionLabel}>THE STORY</span>
        <h2>A world shaped by darkness. A journey towards the light.</h2>
        <p>
          In a land governed by old traditions and forgotten truths, one young
          girl dares to question what everyone else accepts. What begins with
          curiosity becomes a journey of discovery, responsibility and courage.
          As Kira learns about the unseen forces influencing her world, she
          must discover what it means to stand for truth while helping others
          find their way towards restoration.
        </p>
        <div className={styles.seriesFacts}>
          <div><strong>05</strong><span>BOOKS</span></div>
          <div><strong>01</strong><span>CONTINUING STORY</span></div>
          <div><strong>01</strong><span>AUTHOR</span></div>
        </div>
      </section>

      <section className={styles.bookCollection} id="books">
        <div className={styles.sectionHeading}>
          <div>
            <span className={styles.sectionLabel}>THE COMPLETE COLLECTION</span>
            <h2>Five chapters of one great journey.</h2>
          </div>
          <span className={styles.bookCount}>01 — 05</span>
        </div>

        <div className={styles.bookList}>
          {books.map((book) => (
            <article className={styles.bookSection} key={book.number}>
              <div className={styles.bookVisual}>
                <div className={styles.bookCover}>
                  <Image
                    src={book.cover}
                    alt={`${book.title} by Kenneth Muiruri`}
                    fill
                    sizes="(max-width: 760px) 70vw, 340px"
                    priority={book.number === 1}
                  />
                </div>
                <span className={styles.coverCaption}>{book.subtitle}</span>
              </div>

              <div className={styles.bookInfo}>
                <span className={styles.bookNumber}>
                  BOOK {String(book.number).padStart(2, "0")} / 05
                </span>
                <h3>{book.title}</h3>
                <p className={styles.bookAuthor}>By Kenneth Muiruri</p>
                <div className={styles.synopsis}>
                  {book.description.map((paragraph, index) => (
                    <p key={`${book.number}-${index}`}>{paragraph}</p>
                  ))}
                </div>
                <a
                  href={book.amazon}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.amazonButton}
                >
                  Get Book {book.number} on Amazon ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.seriesClosing}>
        <span className={styles.sectionLabel}>CONTINUE THE JOURNEY</span>
        <h2>Discover all five books of ABOMINABLE.</h2>
        <p>
          Explore the complete series and follow Kira&apos;s journey from the first
          questions to the final transformation.
        </p>
        <a href={seriesUrl} target="_blank" rel="noreferrer" className={styles.primaryButton}>
          View ABOMINABLE on Amazon ↗
        </a>
        <p className={styles.authorLine}>
          Written by <a href={authorUrl} target="_blank" rel="noreferrer">Kenneth Muiruri</a>
        </p>
      </section>

      <footer className={styles.footer}>
        <Link href="/books" className={styles.footerWordmark}>
          KENNETH MUIRURI<span>.</span>
        </Link>
        <span>© 2026 Kenneth Muiruri</span>
        <Link href="/books">All books ↗</Link>
      </footer>
    </main>
  );
}