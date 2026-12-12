import InnerPage from "@/components/inner-page";
import ContactForm from "./contact-form";
import { Suspense } from "react";
import type { Metadata } from "next";
import styles from "./contact-page.module.css";

export const metadata: Metadata = {
  title: "Contact KEITIEM DIGITAL LABS | Request a Project Quote",
  description:
    "Tell KEITIEM DIGITAL LABS about your website, SaaS, e-commerce or custom software project. Request a quote and explore practical digital solutions for your business.",
  alternates: {
    canonical: "/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Contact KEITIEM DIGITAL LABS | Start a Project",
    description:
      "Have a digital project in mind? Tell us what you want to achieve and let's explore the right solution for your organisation.",
    url: "https://keitiemdigitallabs.com/contact",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Contact KEITIEM DIGITAL LABS",
    description:
      "Start a conversation about your next digital project.",
  },
};

const capabilities = [
  {
    number: "01",
    title: "Web Design & Development",
    description:
      "Professional websites and digital experiences designed around your organisation, audience and goals.",
    tags: ["Business websites", "Web applications", "Website care"],
  },
  {
    number: "02",
    title: "SaaS & Custom Software",
    description:
      "Purpose-built platforms, business systems and software that help simplify operations and support growth.",
    tags: ["SaaS platforms", "Custom systems", "Integrations"],
  },
  {
    number: "03",
    title: "E-Commerce & Automation",
    description:
      "Online stores, connected business tools and automated workflows that make digital operations more effective.",
    tags: ["Online stores", "CRM solutions", "Automation"],
  },
];

const process = [
  {
    number: "01",
    title: "You tell us what you need",
    description:
      "Share your goals, requirements, budget considerations and preferred timeline.",
  },
  {
    number: "02",
    title: "We understand the opportunity",
    description:
      "We review your enquiry and clarify the details needed to understand the project.",
  },
  {
    number: "03",
    title: "We map out the next step",
    description:
      "Where appropriate, we outline a proposed approach, scope and quotation.",
  },
];

const faqs = [
  {
    question: "What should I include in my project enquiry?",
    answer:
      "Tell us what you want to achieve, the kind of solution you have in mind, your expected timeline and any important requirements. You do not need to have every detail figured out.",
  },
  {
    question: "Can I request a quote before committing?",
    answer:
      "Yes. Submit your project details so we can understand the scope. We can then discuss the requirements and the appropriate quotation or next steps.",
  },
  {
    question: "Do you work with businesses outside Kenya?",
    answer:
      "Yes. KEITIEM DIGITAL LABS welcomes suitable digital projects from businesses and organisations in Kenya and internationally.",
  },
  {
    question: "Can I speak to someone before preparing a detailed brief?",
    answer:
      "Absolutely. You can contact us through WhatsApp for a general discussion. Scheduled appointments will be available separately once our online booking service is launched.",
  },
  {
    question: "What happens after I submit the form?",
    answer:
      "Your enquiry is sent to our team for review. We use the information you provide to understand your needs and determine the most useful next step.",
  },
];

export default function ContactPage() {
  return (
    <InnerPage
      eyebrow="CONTACT KEITIEM DIGITAL LABS"
      title={null}
      description=""
      hideHero
      hideCta
    >
      <div className={styles.contactPage}>
        <section className={styles.hero} aria-labelledby="contact-heading">
          <div className={styles.heroGlow} aria-hidden="true" />

          <div className={styles.heroContent}>
            <div className={styles.heroCopy}>
              <span className={styles.eyebrow}>
                <span className={styles.eyebrowDot} />
                LET&apos;S BUILD SOMETHING USEFUL
              </span>

              <h1 id="contact-heading">
                Your next big idea starts with a{" "}
                <span className={styles.gradientText}>conversation.</span>
              </h1>

              <p className={styles.heroDescription}>
                Whether you are planning a new website, building software,
                improving business operations or exploring a digital idea,
                we would like to hear what you have in mind.
              </p>

              <div className={styles.heroActions}>
                <a className={styles.primaryButton} href="#contact-quote">
                  Request a Quote
                  <span aria-hidden="true">↗</span>
                </a>

                <a
                  className={styles.secondaryButton}
                  href="https://wa.me/254702734775?text=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20a%20project."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WhatsApp Us
                  <span aria-hidden="true">↗</span>
                </a>
              </div>

              <div className={styles.bookingRow}>
                <button
                  className={styles.bookingButton}
                  type="button"
                  disabled
                  aria-describedby="contact-booking-status"
                >
                  Book a Call
                  <span aria-hidden="true">↗</span>
                  <span className={styles.comingSoon}>Coming soon</span>
                </button>
                <p id="contact-booking-status">
                  Online appointment scheduling is coming soon.
                </p>
              </div>

              <div className={styles.heroTrust}>
                <span>Practical digital solutions</span>
                <span>Clear project discussions</span>
                <span>Kenya and worldwide</span>
              </div>
            </div>

            <aside className={styles.heroPanel} aria-label="Contact options">
              <div className={styles.panelTop}>
                <span className={styles.panelLabel}>A GOOD PLACE TO START</span>
                <span className={styles.panelOrb} aria-hidden="true">✳</span>
              </div>

              <p className={styles.panelHeadline}>
                Tell us where you want to go.
              </p>
              <p className={styles.panelDescription}>
                A clear conversation helps us understand the challenge,
                explore possibilities and identify a sensible way forward.
              </p>

              <div className={styles.panelDivider} />

              <a
                className={styles.contactChannel}
                href="https://wa.me/254702734775?text=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20make%20an%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className={styles.channelIcon} aria-hidden="true">↗</span>
                <span>
                  <small>MESSAGE US ON WHATSAPP</small>
                  <strong>+254 702 734 775</strong>
                </span>
                <span className={styles.channelArrow} aria-hidden="true">↗</span>
              </a>

              <div className={styles.panelFoot}>
                <span className={styles.onlineDot} />
                <span>Open to enquiries from Kenya and beyond</span>
              </div>
            </aside>
          </div>

          <div className={styles.heroBottom}>
            <span>WEB DESIGN</span>
            <span>SOFTWARE DEVELOPMENT</span>
            <span>BUSINESS TECHNOLOGY</span>
            <span>DIGITAL TRANSFORMATION</span>
          </div>
        </section>

        <section className={styles.enquirySection} aria-labelledby="enquiry-heading">
          <div className={styles.sectionIntro}>
            <span className={styles.eyebrow}>START WITH THE DETAILS</span>
            <h2 id="enquiry-heading">
              Let&apos;s talk about <span className={styles.gradientText}>your project.</span>
            </h2>
            <p>
              Give us a little context. The more we understand about your
              goals, the better we can guide the conversation.
            </p>

            <div className={styles.enquiryNotes}>
              <div>
                <span className={styles.noteNumber}>01</span>
                <span>
                  <strong>Tell us the goal</strong>
                  <small>What would you like to make possible?</small>
                </span>
              </div>
              <div>
                <span className={styles.noteNumber}>02</span>
                <span>
                  <strong>Share the essentials</strong>
                  <small>Requirements, ideas and expected timing.</small>
                </span>
              </div>
              <div>
                <span className={styles.noteNumber}>03</span>
                <span>
                  <strong>We take it from there</strong>
                  <small>We review your enquiry and consider next steps.</small>
                </span>
              </div>
            </div>

            <p className={styles.responseNote}>
              <strong>Need to follow up?</strong>
              {" "}If you have already submitted an enquiry and have not
              received a response within 24 hours, contact us directly on{" "}
              <a
                href="https://wa.me/254702734775?text=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20following%20up%20on%20my%20enquiry."
                target="_blank"
                rel="noopener noreferrer"
              >
                WhatsApp
              </a>.
            </p>
          </div>

          <div className={styles.formPanel}>
            <div className={styles.formPanelHeader}>
              <div>
                <span className={styles.formKicker}>PROJECT ENQUIRY</span>
                <h3>Request your quote</h3>
              </div>
              <span className={styles.formSymbol} aria-hidden="true">↗</span>
            </div>
            <p className={styles.formIntro}>
              Complete the form below and tell us what you are looking to build.
            </p>

            <Suspense
              fallback={
                <p className={styles.formLoading}>Loading the enquiry form...</p>
              }
            >
              <ContactForm />
            </Suspense>

            <p className={styles.formPrivacy}>
              Please do not include passwords, payment card details or other
              sensitive account information in your enquiry.
            </p>
          </div>
        </section>

        <section className={styles.capabilities} aria-labelledby="capabilities-heading">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>WHAT WE CAN HELP WITH</span>
            <h2 id="capabilities-heading">
              Technology with a <span className={styles.gradientText}>business purpose.</span>
            </h2>
            <p>
              We bring design, software and business technology together
              to help organisations create better digital experiences.
            </p>
          </div>

          <div className={styles.capabilityGrid}>
            {capabilities.map((item) => (
              <article className={styles.capabilityCard} key={item.number}>
                <span className={styles.cardNumber}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <div className={styles.tagList}>
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.process} aria-labelledby="process-heading">
          <div className={styles.sectionHeading}>
            <span className={styles.eyebrow}>A CLEAR WAY FORWARD</span>
            <h2 id="process-heading">What happens after you get in touch?</h2>
            <p>
              No complicated process. Just a considered conversation
              about what you need and how we may be able to help.
            </p>
          </div>

          <div className={styles.processGrid}>
            {process.map((item) => (
              <article className={styles.processCard} key={item.number}>
                <span className={styles.processNumber}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.faq} aria-labelledby="faq-heading">
          <div className={styles.faqIntro}>
            <span className={styles.eyebrow}>GOOD TO KNOW</span>
            <h2 id="faq-heading">
              A few things you might be wondering.
            </h2>
            <p>
              If you are still shaping your idea, that is perfectly fine.
              These answers should help you take the first step.
            </p>
          </div>

          <div className={styles.faqList}>
            {faqs.map((item) => (
              <details key={item.question} className={styles.faqItem}>
                <summary>
                  {item.question}
                  <span aria-hidden="true">+</span>
                </summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={styles.about} aria-labelledby="about-contact-heading">
          <div className={styles.aboutGlow} aria-hidden="true" />
          <div className={styles.aboutContent}>
            <div>
              <span className={styles.eyebrow}>KEITIEM DIGITAL LABS</span>
              <h2 id="about-contact-heading">
                Digital experiences.
                <br />
                <span className={styles.gradientText}>Smarter business.</span>
              </h2>
            </div>
            <div className={styles.aboutCopy}>
              <p>
                KEITIEM DIGITAL LABS helps businesses grow through thoughtful
                web design and practical digital solutions, including SaaS
                platforms, e-commerce and custom software.
              </p>
              <p>
                We focus on useful technology, quality and meaningful results
                for startups, entrepreneurs, SMEs and established organisations.
              </p>
              <a href="#contact-quote" className={styles.aboutLink}>
                Tell us what you have in mind <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </section>
      </div>
    </InnerPage>
  );
}
