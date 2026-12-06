import InnerPage from "@/components/inner-page";
import ContactForm from "./contact-form";
import { Suspense } from "react";

export default function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; message?: string }>;
}) {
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
          <ContactFormWithParams searchParams={searchParams} />
        </Suspense>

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

async function ContactFormWithParams({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; message?: string }>;
}) {
  const params = await searchParams;
  const initialService = typeof params.service === "string" ? params.service : "";
  const initialMessage = typeof params.message === "string" ? params.message : "";

  return (
    <ContactForm
      initialService={initialService}
      initialMessage={initialMessage}
    />
  );
}
