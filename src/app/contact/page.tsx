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

          <div className="contact-primary-actions">
            <a className="button-primary" href="#contact-quote">
              Request a Quote <span aria-hidden="true">↗</span>
            </a>
            <button
              className="contact-call-button"
              type="button"
              disabled
              aria-describedby="contact-booking-status"
            >
              Book a Call <span aria-hidden="true">↗</span>
              <span className="contact-booking-coming-soon">Coming soon</span>
            </button>
            <p id="contact-booking-status" className="contact-booking-note">
              Online appointment scheduling is coming soon.
            </p>
          </div>

          <div className="contact-assurances">
            <span>Practical digital solutions</span>
            <span>Clear project discussions</span>
            <span>Kenya and worldwide</span>
          </div>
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

      <section className="contact-next-steps" aria-labelledby="contact-next-heading">
  <span className="eyebrow">A CLEAR WAY FORWARD</span>
  <h2 id="contact-next-heading">What happens after you get in touch?</h2>
  <div className="contact-process-grid">
    <article>
      <span className="contact-step-number">01</span>
      <h3>Tell us about your project</h3>
      <p>Share your goals, requirements, budget considerations and preferred timeline.</p>
    </article>
    <article>
      <span className="contact-step-number">02</span>
      <h3>We discuss your needs</h3>
      <p>We review your enquiry and clarify the details needed to understand the project.</p>
    </article>
    <article>
      <span className="contact-step-number">03</span>
      <h3>Receive your next steps</h3>
      <p>Where appropriate, we outline a proposed approach, scope and quotation.</p>
    </article>
  </div>
</section>

<section className="contact-capabilities" aria-labelledby="contact-capabilities-heading">
  <span className="eyebrow">HOW WE CAN HELP</span>
  <h2 id="contact-capabilities-heading">Technology that moves your business forward.</h2>
  <div className="contact-capability-grid">
    <article>
      <h3>Web Design & Development</h3>
      <p>Professional websites and digital experiences built around your organisation and audience.</p>
    </article>
    <article>
      <h3>SaaS & Custom Software</h3>
      <p>Purpose-built platforms, business systems and software that support the way you work.</p>
    </article>
    <article>
      <h3>E-Commerce & Business Technology</h3>
      <p>Online stores, integrations, automation and digital tools that make business easier to manage.</p>
    </article>
  </div>
</section>

<section className="contact-faq" aria-labelledby="contact-faq-heading">
  <span className="eyebrow">BEFORE YOU ENQUIRE</span>
  <h2 id="contact-faq-heading">A few helpful answers.</h2>

  <details>
    <summary>What should I include in my project enquiry?</summary>
    <p>Tell us what you want to achieve, the kind of solution you have in mind, your expected timeline and any important requirements. You do not need to have every detail figured out.</p>
  </details>

  <details>
    <summary>Can I request a quote before committing?</summary>
    <p>Yes. Submit your project details so we can understand the scope. We can then discuss the requirements and the appropriate quotation or next steps.</p>
  </details>

  <details>
    <summary>Do you work with businesses outside Kenya?</summary>
    <p>Yes. KEITIEM DIGITAL LABS welcomes suitable digital projects from businesses and organisations in Kenya and internationally.</p>
  </details>

  <details>
    <summary>Can we discuss the project before I submit a detailed brief?</summary>
    <p>Yes. You can send us a WhatsApp message using the Prefer WhatsApp option. Scheduled appointments will be available separately once our online booking service is launched.</p>
  </details>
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
