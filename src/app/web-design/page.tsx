import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Check, MonitorSmartphone, Search, PanelsTopLeft, Gauge } from "lucide-react";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Professional Web Design Services in Kenya",
  description:
    "KEITIEM DIGITAL LABS designs responsive business websites, landing pages and search-friendly digital experiences for businesses in Kenya and worldwide.",
  alternates: {
    canonical: "/web-design",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Professional Web Design Services in Kenya",
    description:
      "Explore business website design, responsive development, landing pages and website improvements by KEITIEM DIGITAL LABS.",
    url: "https://keitiemdigitallabs.com/web-design",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Professional Web Design Services in Kenya",
    description:
      "Responsive business websites and digital experiences by KEITIEM DIGITAL LABS.",
  },
};

const services = [
  { icon: PanelsTopLeft, title: "Business websites", text: "Professional websites that communicate your value and turn visitors into enquiries.", image: "/images/velloria-westland-spa-preview.webp", imageAlt: "Velloria Westland Spa website design" },
  { icon: MonitorSmartphone, title: "Responsive web design", text: "Consistent, intuitive experiences across mobile, tablet and desktop.", image: "/images/kennethuku-skin-on-cream-preview.webp", imageAlt: "Kennethuku and Skin on Cream website design" },
  { icon: Search, title: "Landing pages & SEO", text: "Focused landing pages and search-friendly foundations that help customers find you.", image: "/images/nexus-documentation-preview.webp", imageAlt: "Nexus Documentation website design" },
  { icon: Gauge, title: "Website improvement", text: "Thoughtful redesigns, performance improvements and better user journeys.", image: "/images/heraldic-furniture-lifestyle-preview.webp", imageAlt: "Heraldic Furniture and Lifestyle website design" },
];

function WebDesignHeroVisual() {
  return (
    <div className="web-design-hero-visual">
      <div className="web-design-hero-main">
        <Image
          src="/images/velloria-westland-spa-preview.webp"
          alt="Featured business website design"
          fill
          priority
          sizes="(max-width: 760px) 100vw, 55vw"
        />
        <span className="web-design-image-label">WEBSITE DESIGN / 01</span>
      </div>
      <div className="web-design-hero-secondary">
        <div className="web-design-hero-tile">
          <Image
            src="/images/kennethuku-skin-on-cream-preview.webp"
            alt="Responsive website example"
            fill
            sizes="220px"
          />
        </div>
        <div className="web-design-hero-tile">
          <Image
            src="/images/nexus-documentation-preview.webp"
            alt="Business landing page example"
            fill
            sizes="220px"
          />
        </div>
      </div>
      <div className="web-design-hero-caption">
        <span className="web-design-caption-dot" />
        <span>Digital experiences, made with purpose.</span>
      </div>
    </div>
  );
}
export default function WebDesignPage() {
  return (
    <InnerPage
      eyebrow="01 / WEB DESIGN"
      title={<>Your website should work as hard as <span className="gradient-text">you do.</span></>}
      description="We design and build modern websites that make strong first impressions, communicate clearly and help businesses grow."
      heroVisual={<WebDesignHeroVisual />}
    >
      <div className="web-design-page">
      <section className="inner-section section-shell">
        <div className="inner-section-heading">
          <span className="eyebrow">WHAT WE CREATE</span>
          <h2>Designed with purpose.<br /><span className="gradient-text">Built for results.</span></h2>
        </div>
        <div className="offering-grid">
          {services.map(({ icon: Icon, title, text, image, imageAlt }, index) => (
            <article className="offering-card web-design-card" key={title}>
              <div className="web-design-card-image">
                <Image src={image} alt={imageAlt} fill sizes="(max-width: 760px) 100vw, 45vw" />
              </div>
              <span className="offering-number">0{index + 1}</span>
              <Icon size={25} />
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="inner-band">
        <div className="section-shell split-content">
          <div>
            <span className="eyebrow">OUR APPROACH</span>
            <h2>From first idea to <span className="gradient-text">launch day.</span></h2>
          </div>
          <ul className="check-list">
            {["Understand your business and audience", "Plan the structure and user experience", "Design and develop responsively", "Test, refine and prepare for launch"].map(item => (
              <li key={item}><Check size={17} /> {item}</li>
            ))}
          </ul>
        </div>
      </section>
      <section className="inner-band">
        <div className="section-shell split-content">
          <div>
            <span className="eyebrow">WHAT YOUR WEBSITE NEEDS</span>
            <h2>A useful online presence starts with <span className="gradient-text">the right foundations.</span></h2>
          </div>
          <div>
            <p className="large-copy">
              A business website should do more than look attractive. It should
              explain what you offer, make important information easy to find
              and give potential customers a clear next step.
            </p>
            <ul className="check-list">
              <li><Check size={17} /> Clear page structure and navigation</li>
              <li><Check size={17} /> Responsive layouts for mobile and desktop</li>
              <li><Check size={17} /> Search-friendly page structure and content</li>
              <li><Check size={17} /> Contact paths that make enquiries easier</li>
            </ul>
            <p>
              Explore our <Link href="/work" className="text-link">website and digital projects</Link>,
              or learn about our <Link href="/saas-ecommerce" className="text-link">custom software solutions</Link>.
            </p>
          </div>
        </div>
      </section>
      <section className="inner-section section-shell compact-section">
        <span className="eyebrow">LET&apos;S BUILD YOUR ONLINE PRESENCE</span>
        <h2>Ready for a website that moves you forward?</h2>
        <Link href="/contact" className="text-link">Discuss your website <ArrowUpRight size={17} /></Link>
      </section>
      </div>
    </InnerPage>
  );
}
