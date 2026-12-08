import InnerPage from "@/components/inner-page";
import ContactForm from "./contact-form";
import { Suspense } from "react";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "Contact Us – Discuss Your Digital Project",
  description:
    "Have a website, SaaS, e-commerce or custom software project in mind? Contact KEITIEM DIGITAL LABS to discuss your goals and digital solutions.",
  alternates: {
    canonical: "/contact",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Contact Us – Discuss Your Digital Project",
    description:
      "Tell us what you want to make possible. Discuss your website, software or digital business project with our team.",
    url: "https://keitiemdigitallabs.com/contact",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Contact Us – Discuss Your Digital Project",
    description:
      "Get in touch to discuss your next digital project.",
  },
};
export default function ContactPage() {
  return (
    <InnerPage
      eyebrow="CONTACT KEITIEM DIGITAL LABS"
      title={null}
      description=""
      hideHero
      hideCta
    >
      <section className="contact-combined section-shell">
        <div className="contact-form-heading">
          <span className="eyebrow">START A PROJECT</span>
          <h1>Tell us what you want to <span className="gradient-text">make possible.</span></h1>
          <p>Share your project details and we&apos;ll get back to you.</p>
        </div>

        <Suspense fallback={<p>Loading contact form...</p>}>
          <ContactForm />
        </Suspense>

        <p className="contact-response-note">
          <strong>Haven&apos;t received a response within 24 hours?</strong>{" "}
          Contact us directly on{" "}
          <a
            href="https://wa.me/254702734775?text=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20following%20up%20on%20my%20enquiry."
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
          {" "}and we&apos;ll be happy to assist.
        </p>

        <a
          className="contact-whatsapp"
          href="https://wa.me/254702734775?text=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20make%20an%20enquiry."
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with KEITIEM DIGITAL LABS on WhatsApp"
        >
          <span className="contact-whatsapp-icon">↗</span>
          <span>
            <strong>Prefer WhatsApp?</strong>
            <small>+254 702 734 775</small>
          </span>
        </a>
      </section>

      <section className="inner-band contact-about">
        <div className="section-shell split-content">
          <div>
            <span className="eyebrow">ABOUT US</span>
            <h2>Digital experiences.<br /><span className="gradient-text">Smarter business.</span></h2>
          </div>
          <p className="large-copy">
            KEITIEM DIGITAL LABS helps businesses grow through thoughtful web design
            and practical digital solutions, including SaaS platforms and e-commerce.
            We focus on useful technology, quality and meaningful results.
          </p>
        </div>
      </section>
    </InnerPage>
  );
}
