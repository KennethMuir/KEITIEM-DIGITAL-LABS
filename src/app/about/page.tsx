import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InnerPage from "@/components/inner-page";

export const metadata: Metadata = {
  title: "About KEITIEM DIGITAL LABS | Digital Solutions for Business",
  description:
    "Learn how KEITIEM DIGITAL LABS brings web design, software, e-commerce and practical digital services together to help businesses move forward.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About KEITIEM DIGITAL LABS",
    description:
      "Thoughtful design and practical technology for businesses.",
    url: "https://keitiemdigitallabs.com/about",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "About KEITIEM DIGITAL LABS",
    description:
      "Thoughtful design and practical technology for businesses.",
  },
};

const principles = [
  {
    number: "01",
    title: "Start with the real need",
    description:
      "We focus on the business challenge, audience and intended outcome before choosing the technology.",
  },
  {
    number: "02",
    title: "Make it clear and useful",
    description:
      "Good digital experiences should feel intuitive, communicate clearly and make the next step easier.",
  },
  {
    number: "03",
    title: "Build with room to grow",
    description:
      "We consider maintainability, flexibility and the next stage of the business when shaping digital solutions.",
  },
];

const industries = [
  { label: "Real Estate & Property", href: "/real-estate" },
  { label: "Hospitality & Lifestyle", href: "/hospitality-lifestyle" },
  { label: "Retail & E-Commerce", href: "/retail-ecommerce" },
  { label: "Professional & Enterprise", href: "/professional-enterprise" },
];

export default function AboutPage() {
  return (
    <InnerPage
      eyebrow="ABOUT KEITIEM DIGITAL LABS"
      title={
        <>
          Digital experiences.
          <br />
          <span className="gradient-text">Smarter business.</span>
        </>
      }
      description="We bring thoughtful design and practical technology together to help businesses work better, connect with customers and move forward."
    >
      <div className="about-page">
        <section className="about-story inner-section section-shell">
          <div className="about-story-heading">
            <span className="eyebrow">WHY WE EXIST</span>
            <h2>
              Technology should make{" "}
              <span className="gradient-text">business better.</span>
            </h2>
          </div>

          <div className="about-story-copy">
            <p>
              Digital tools should do more than look impressive. They should
              help a business communicate its value, serve customers and
              operate with greater clarity.
            </p>
            <p>
              KEITIEM DIGITAL LABS brings design, development and practical
              digital thinking together — creating websites, platforms and
              connected solutions around the needs of each business.
            </p>
            <p>
              Our focus is useful technology: solutions that make sense for
              the people who use them and the businesses that depend on them.
            </p>
          </div>
        </section>

        <section className="about-capabilities inner-band">
          <div className="section-shell">
            <div className="about-section-heading">
              <span className="eyebrow">WHAT WE BRING TOGETHER</span>
              <h2>
                One digital partner.{" "}
                <span className="gradient-text">Connected capabilities.</span>
              </h2>
              <p>
                From your online presence to the systems behind your
                operations, we help bring the important pieces together.
              </p>
            </div>

            <div className="about-capability-grid">
              <article className="about-capability-card">
                <span className="about-card-number">
                  01 / DESIGN & DEVELOPMENT
                </span>
                <h3>Websites that work as hard as your business.</h3>
                <p>
                  Brand-led websites designed to communicate clearly, build
                  trust and turn interest into meaningful enquiries.
                </p>
                <Link href="/web-design">
                  Explore web design <ArrowUpRight size={15} />
                </Link>
              </article>

              <article className="about-capability-card">
                <span className="about-card-number">
                  02 / DIGITAL PRODUCTS
                </span>
                <h3>Platforms and systems built around the way you work.</h3>
                <p>
                  Custom software, SaaS platforms, e-commerce and connected
                  digital solutions that support business operations and
                  growth.
                </p>
                <Link href="/saas-ecommerce">
                  Explore software & commerce <ArrowUpRight size={15} />
                </Link>
              </article>
            </div>
          </div>
        </section>

        <section className="about-principles inner-section section-shell">
          <div className="about-section-heading">
            <span className="eyebrow">HOW WE APPROACH THE WORK</span>
            <h2>
              Thoughtful by design.{" "}
              <span className="gradient-text">Practical by nature.</span>
            </h2>
            <p>
              The best solution is not necessarily the most complicated one.
              It is the one that addresses the need and works in the real
              world.
            </p>
          </div>

          <div className="about-principles-list">
            {principles.map((principle) => (
              <article className="about-principle" key={principle.number}>
                <span className="about-principle-number">
                  {principle.number}
                </span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about-industries inner-band">
          <div className="section-shell">
            <div className="about-section-heading">
              <span className="eyebrow">WHO WE SUPPORT</span>
              <h2>
                Digital solutions shaped around{" "}
                <span className="gradient-text">your industry.</span>
              </h2>
              <p>
                We work across different business environments, adapting the
                solution to the audience, service and way the organisation
                operates.
              </p>
            </div>

            <div className="about-industry-links">
              {industries.map((industry) => (
                <Link href={industry.href} key={industry.href}>
                  {industry.label}
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="about-closing section-shell">
          <div>
            <span className="eyebrow">LET&apos;S BUILD WHAT&apos;S NEXT</span>
            <h2>
              Have a business goal{" "}
              <span className="gradient-text">in mind?</span>
            </h2>
            <p>
              Tell us what you are working towards. We can explore the right
              digital solution for your next step.
            </p>
          </div>
          <Link href="/contact" className="button-primary">
            Start a conversation <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </InnerPage>
  );
}
