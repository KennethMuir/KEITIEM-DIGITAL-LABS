import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Website Design & Software Development Portfolio",
  description:
    "Explore KEITIEM DIGITAL LABS projects across business websites, e-commerce experiences, corporate platforms and digital solutions.",
  alternates: {
    canonical: "/work",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Website Design & Software Development Portfolio",
    description:
      "View selected website, e-commerce and digital platform projects by KEITIEM DIGITAL LABS.",
    url: "https://keitiemdigitallabs.com/work",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Website Design & Software Development Portfolio",
    description:
      "Selected business website, e-commerce and digital platform projects by KEITIEM DIGITAL LABS.",
  },
};

const portfolioProjects = [
  {
    number: "01",
    title: "Beauty in the Jungle",
    text: "A beauty and lifestyle website presenting its services, brand experience and customer enquiries.",
    tag: "BEAUTY & LIFESTYLE",
    image: "/images/beauty-in-the-jungle-portfolio-preview.png",
    href: "https://www.beautyinthejungle.com/",
  },
  {
    number: "02",
    title: "Nexus Documentation",
    text: "A corporate documentation and training platform focused on building structured, professional documentation systems.",
    tag: "CORPORATE DOCUMENTATION & TRAINING",
    image: "/images/nexus-documentation-preview.webp",
    href: "https://corporate-documentation-and-trainin.vercel.app/",
  },
  {
    number: "03",
    title: "Kennethuku & Skin on Cream",
    text: "A fashion e-commerce experience showcasing apparel, collections and an online shopping journey.",
    tag: "FASHION & E-COMMERCE",
    image: "/images/kennethuku-skin-on-cream-preview.webp",
    href: "https://kennethuku-and-skin-on-cream.vercel.app/",
  },
  {
    number: "04",
    title: "Heraldic Furniture & Lifestyle",
    text: "A premium furniture and lifestyle experience presenting furniture collections and bespoke design.",
    tag: "FURNITURE & LIFESTYLE",
    image: "/images/heraldic-furniture-lifestyle-preview.webp",
    href: "https://heraldic-furniture-lifestyle.vercel.app/",
  },
  {
    number: "05",
    title: "Nairobi Westlands Spa",
    text: "A premium spa and wellness website presenting restorative treatments, packages and a refined booking experience.",
    tag: "SPA & WELLNESS",
    image: "/images/nairobi-westlands-spa-preview.webp",
    href: "https://nairobi-westlandsspa.vercel.app/",
  },
  {
    number: "06",
    title: "Velloria Westland Spa",
    text: "A website project for a spa and hospitality brand.",
    tag: "SPA & HOSPITALITY",
    image: "/images/velloria-westland-spa-preview.webp",
    href: "https://velloriawestlandspa.com/",
  },

    {
      number: "07",
      title: "Gold Wood",
      text: "A refined digital experience showcasing furniture collections and bespoke furniture solutions.",
      tag: "FURNITURE & INTERIORS",
      image: "/images/gold-wood-portfolio-preview.png",
      href: "https://gold-wood.vercel.app/",
    },
    {
      number: "08",
      title: "Davimo Gold",
      text: "An elegant bakery experience presenting cake collections and personalised cake enquiries.",
      tag: "CAKES & CONFECTIONS",
      image: "/images/davimo-gold-portfolio-preview.png",
      href: "https://davimo-gold.vercel.app/",
    },  ];

export default function WorkPage() {
  return (
    <InnerPage
      eyebrow="SELECTED WORK"
      title={<>Digital work. <span className="gradient-text">Real businesses.</span></>}
      description="Explore a selection of live websites designed and developed by KEITIEM DIGITAL LABS across beauty, retail, furniture, bakery, hospitality and professional services."
    >
      <section className="inner-section section-shell work-page">
        <div className="work-page-heading">
          <span className="eyebrow">THE PORTFOLIO</span>
          <h2>A closer look at our work.</h2>
          <p>
            Every project has its own audience, purpose and business goals.
            Explore the live websites to see each experience for yourself.
          </p>
        </div>

        <div className="work-project-grid">
          {portfolioProjects.map(
            ({ number, title, text, tag, image, href }) => (
              <article className="work-project-card" key={number}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="work-project-image"
                  aria-label={`Visit the ${title} website`}
                >
                  <Image
                    src={image}
                    alt={`${title} website preview`}
                    fill
                    priority={number === "01"}
                    sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 50vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                  <span className="work-project-number">{number}</span>
                </a>

                <div className="work-project-content">
                  <div className="work-project-meta">{tag}</div>
                  <h2>{title}</h2>
                  <p>{text}</p>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-project-link"
                  >
                    Visit Live Website <ArrowUpRight size={17} />
                  </a>
                </div>
              </article>
            ),
          )}
        </div>

        <div className="portfolio-note">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let’s create something that moves your business forward.</h2>
          <p>
            Whether you need a business website, an e-commerce experience or a
            custom digital platform, we can help you shape the right solution.
          </p>
          <div className="work-page-actions">
            <Link href="/web-design" className="text-link">
              Explore web design <ArrowUpRight size={17} />
            </Link>
            <Link href="/saas-ecommerce" className="text-link">
              Explore SaaS and e-commerce <ArrowUpRight size={17} />
            </Link>
            <Link href="/contact" className="text-link">
              Start a conversation <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}