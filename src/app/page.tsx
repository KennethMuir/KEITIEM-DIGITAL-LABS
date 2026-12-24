import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import TotalVisits from "@/components/total-visits";


export const metadata: Metadata = {
  title: "Web Design, SaaS & Digital Solutions Company in Kenya",
  description:
    "KEITIEM DIGITAL LABS builds professional websites, custom SaaS platforms, e-commerce solutions and business systems for organisations in Kenya and worldwide.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Web Design, SaaS & Digital Solutions Company in Kenya",
    description:
      "Websites, SaaS platforms, e-commerce and practical digital solutions that help businesses operate smarter and grow.",
    url: "https://keitiemdigitallabs.com/",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Web Design, SaaS & Digital Solutions Company in Kenya",
    description:
      "Websites, SaaS, e-commerce and business systems for organisations in Kenya and worldwide.",
  },
};
export default function HomePage() {
  return (
    <>
      <SiteHeader />

<main className="home-divisions-page">
        <section className="home-divisions section-shell">
          <div className="home-market-intro">
            <p className="home-market-intro-question">
              DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES
            </p>
                        <p className="home-market-intro-copy">
              From Kenya to the global market, we help startups, entrepreneurs, SMEs
              and established organisations turn business ideas and challenges into
              practical digital solutions. We design and develop websites, e-commerce
              platforms, custom software and business systems that help businesses
              launch, operate smarter, serve customers and grow.
            </p>
          </div>
          <div className="home-divisions-heading">
            <p className="eyebrow">01 / WHAT WE DO</p>

            <h1>
              We build digital solutions that move businesses forward.
            </h1>

            <p className="home-divisions-intro">
              From high-performing websites to custom software, e-commerce
              platforms and integrated business systems, we create technology
              that helps businesses work better, serve customers and pursue
              new opportunities.
            </p>

          </div>

          <div className="home-division-grid">
            <Link href="/web-design" className="home-division-card">
              <span className="home-division-number">01 / DIVISION</span>
              <h2>Web Design</h2>

              <p>
                Digital experiences that make your brand impossible to
                overlook. Beautifully designed, thoughtfully engineered
                and built to convert.
              </p>

              <ul>
                <li>Business &amp; corporate websites</li>
                <li>Landing pages &amp; portfolios</li>
                <li>UI/UX design &amp; redesigns</li>
                <li>Responsive design &amp; SEO</li>
              </ul>

              <span className="home-division-link">
                Explore web design <span aria-hidden="true">↗</span>
              </span>
            </Link>

            <Link href="/saas-ecommerce" className="home-division-card">
              <span className="home-division-number">02 / DIVISION</span>
              <h2>SaaS / E-Commerce</h2>

              <p>
                Powerful digital products and commerce experiences that
                simplify operations, connect customers and unlock new
                opportunities.
              </p>

              <ul>
                <li>Custom SaaS applications</li>
                <li>E-commerce &amp; online stores</li>
                <li>Business management systems</li>
                <li>Automation &amp; integrations</li>
              </ul>

              <span className="home-division-link">
                Explore solutions <span aria-hidden="true">↗</span>
              </span>
            </Link>
          </div>

          <section className="home-industries">
            <div className="home-industries-heading">
              <p className="eyebrow">02 / INDUSTRIES WE SERVE</p>
              <h2>Digital solutions shaped around your industry.</h2>
              <p>
                Every business has different demands. We create digital
                experiences and systems that respond to the way your industry
                operates and the people it serves.
              </p>
            </div>

            <div className="home-industries-grid">
              <Link href="/real-estate" className="home-industry-card">
                <span className="home-industry-number">01</span>
                <h3>Real Estate &amp; Property</h3>
                <p>
                  Property websites, listing platforms, lead generation
                  experiences and property management systems.
                </p>
              </Link>

              <Link href="/hospitality-lifestyle" className="home-industry-card"><span className="home-industry-number">02</span>
                <h3>Hospitality &amp; Lifestyle</h3>
                <p>
                  Digital experiences for hotels, restaurants, wellness
                  brands and service-based businesses.
                </p></Link>

              <Link href="/retail-ecommerce" className="home-industry-card">
                <span className="home-industry-number">03</span>
                <h3>Retail &amp; E-Commerce</h3>
                <p>
                  Online stores, product catalogues, payment experiences
                  and order management solutions.
                </p>
              </Link>

              <Link href="/professional-enterprise" className="home-industry-card">
                <span className="home-industry-number">04</span>
                <h3>Professional &amp; Enterprise</h3>
                <p>
                  Corporate websites, internal business systems,
                  workflow automation and integrations.
                </p>
              </Link>
            </div>
          </section>

          <div className="home-additional-services">
            <div className="home-additional-heading">
              <p className="eyebrow">03 / ADDITIONAL SERVICES</p>
              <h2>More ways to move your business forward.</h2>
              <p>
                Practical digital support for the everyday challenges
                that come with running and growing a business.
              </p>
            </div>

            <div className="home-additional-grid">
              <Link href="/services" className="home-service-card">
                <div className="home-service-image service-image service-image--website-care" aria-hidden="true" />
                <span className="home-service-number">01</span>
                <h3>Website Care &amp; Maintenance</h3>
                <p>Keep your website secure, updated, reliable and performing at its best.</p>
                <span className="home-service-link">Explore service <span aria-hidden="true">↗</span></span>
              </Link>

              <Link href="/services" className="home-service-card">
                <div className="home-service-image service-image service-image--digital-marketing" aria-hidden="true" />
                <span className="home-service-number">02</span>
                <h3>Digital Marketing &amp; Media Buying</h3>
                <p>Reach the right audiences through focused digital campaigns and measurable activity.</p>
                <span className="home-service-link">Explore service <span aria-hidden="true">↗</span></span>
              </Link>

              <Link href="/services" className="home-service-card">
                <div className="home-service-image service-image service-image--crm-lead-management" aria-hidden="true" />
                <span className="home-service-number">03</span>
                <h3>CRM &amp; Lead Management</h3>
                <p>Organise enquiries, manage customer relationships and make follow-ups easier.</p>
                <span className="home-service-link">Explore service <span aria-hidden="true">↗</span></span>
              </Link>

              <Link href="/services" className="home-service-card">
                <div className="home-service-image service-image service-image--content-brand-management" aria-hidden="true" />
                <span className="home-service-number">04</span>
                <h3>Content &amp; Brand Management</h3>
                <p>Present a consistent, professional brand across your digital channels.</p>
                <span className="home-service-link">Explore service <span aria-hidden="true">↗</span></span>
              </Link>

              <Link href="/services" className="home-service-card">
                <div className="home-service-image service-image service-image--business-automation" aria-hidden="true" />
                <span className="home-service-number">05</span>
                <h3>Business Automation &amp; Integrations</h3>
                <p>Connect the tools you use and reduce repetitive administrative work.</p>
                <span className="home-service-link">Explore service <span aria-hidden="true">↗</span></span>
              </Link>

              <Link href="/services" className="home-service-card">
                <div className="home-service-image service-image service-image--digital-strategy" aria-hidden="true" />
                <span className="home-service-number">06</span>
                <h3>Digital Strategy &amp; Advisory</h3>
                <p>Make informed technology decisions based on your goals and operations.</p>
                <span className="home-service-link">Explore service <span aria-hidden="true">↗</span></span>
              </Link>
            </div>

          <div className="ministry-initiative">
  <div className="ministry-initiative-copy">
    <p className="ministry-initiative-eyebrow">A SPECIAL INITIATIVE / FAITH &amp; COMMUNITY</p>
    <h2>Websites for Christian Non-Profits.</h2>
    <p className="ministry-initiative-intro">
      Professional website design and development for qualifying churches,
      ministries and Christian organisations.
    </p>
  </div>
  <Link href="/nonprofit" className="button-primary ministry-initiative-button">
    Explore the initiative <span aria-hidden="true">↗</span>
  </Link>
</div>
            <Link href="/services" className="home-services-all">
              View all services <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <section className="home-selected-work">
            <div className="home-selected-heading">
              <div>
                <p className="eyebrow">04 / SELECTED WORK</p>
                <h2>Digital experiences built for real business needs.</h2>
              </div>
              <p>
                Explore a selection of websites and digital platforms
                designed and developed for different industries.
              </p>
            </div>

            <div className="home-selected-grid">
              <article className="home-selected-card">
                <Link href="/work" className="home-selected-visual">
                  <Image
                    src="/images/clicknshop-portfolio-preview.png"
                    alt="ClickNShop e-commerce storefront preview"
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </Link>
                <div className="home-selected-content">
                  <span className="home-selected-category">E-COMMERCE</span>
                  <h3>ClickNShop</h3>
                  <p>
                    An e-commerce storefront designed around product
                    discovery and the online shopping experience.
                  </p>
                  <Link href="/work" className="home-selected-link">
                    Explore project <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>

              <article className="home-selected-card">
                <a
                  href="https://corporate-documentation-and-trainin.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-selected-visual"
                >
                  <Image
                    src="/images/nexus-documentation-preview.webp"
                    alt="Nexus Documentation website preview"
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </a>
                <div className="home-selected-content">
                  <span className="home-selected-category">CORPORATE PLATFORM</span>
                  <h3>Nexus Documentation</h3>
                  <p>
                    A professional digital platform for corporate
                    documentation and training services.
                  </p>
                  <a
                    href="https://corporate-documentation-and-trainin.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-selected-link"
                  >
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>

              <article className="home-selected-card">
                <a
                  href="https://nairobi-westlandsspa.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-selected-visual"
                >
                  <Image
                    src="/images/nairobi-westlands-spa-preview.webp"
                    alt="Nairobi Westlands Spa website preview"
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </a>
                <div className="home-selected-content">
                  <span className="home-selected-category">HOSPITALITY &amp; WELLNESS</span>
                  <h3>Nairobi Westlands Spa</h3>
                  <p>
                    A refined online presence for a spa, presenting its
                    services and customer experience.
                  </p>
                  <a
                    href="https://nairobi-westlandsspa.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-selected-link"
                  >
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
              <article className="home-selected-card">
                <a
                  href="https://gold-wood.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-selected-visual"
                >
                  <Image
                    src="/images/gold-wood-portfolio-preview.png"
                    alt="Gold Wood furniture and interiors website preview"
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </a>
                <div className="home-selected-content">
                  <span className="home-selected-category">FURNITURE &amp; INTERIORS</span>
                  <h3>Gold Wood</h3>
                  <p>
                    A refined digital experience showcasing furniture
                    collections and bespoke furniture solutions.
                  </p>
                  <a
                    href="https://gold-wood.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-selected-link"
                  >
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>

              <article className="home-selected-card">
                <a
                  href="https://davimo-gold.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="home-selected-visual"
                >
                  <Image
                    src="/images/davimo-gold-portfolio-preview.png"
                    alt="Davimo Gold cakes and bakery website preview"
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    style={{ objectFit: "cover", objectPosition: "top" }}
                  />
                </a>
                <div className="home-selected-content">
                  <span className="home-selected-category">CAKES &amp; CONFECTIONS</span>
                  <h3>Davimo Gold</h3>
                  <p>
                    An elegant bakery experience presenting cake collections
                    and personalised cake enquiries.
                  </p>
                  <a
                    href="https://davimo-gold.vercel.app/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="home-selected-link"
                  >
                    Visit website <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </article>
            </div>

            <div className="home-selected-footer">
              <Link href="/work" className="button-primary">
                Explore all projects <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </section>
        </section>
                <section className="home-how-we-work">
            <div className="home-process-heading">
              <p className="eyebrow">05 / HOW WE WORK</p>
              <h2>A clear process. A considered solution.</h2>
              <p>
                We keep projects collaborative and focused, guiding you
                from the first conversation through to launch and beyond.
              </p>
            </div>

            <div className="home-process-grid">
              <article className="home-process-step">
                <span className="home-process-number">01</span>
                <h3>Discover</h3>
                <p>
                  We learn about your organisation, goals, audience and
                  the challenges your digital project needs to address.
                </p>
              </article>

              <article className="home-process-step">
                <span className="home-process-number">02</span>
                <h3>Plan</h3>
                <p>
                  We define the project scope, structure, priorities and
                  a practical direction for the solution.
                </p>
              </article>

              <article className="home-process-step">
                <span className="home-process-number">03</span>
                <h3>Build</h3>
                <p>
                  We design, develop and refine the experience, keeping
                  you involved as the work takes shape.
                </p>
              </article>

              <article className="home-process-step">
                <span className="home-process-number">04</span>
                <h3>Launch &amp; Support</h3>
                <p>
                  We prepare your solution for launch and can continue
                  supporting its maintenance and improvement.
                </p>
              </article>
            </div>
          </section>

          <section className="home-final-cta">
            <div className="home-final-cta-copy">
              <p className="eyebrow">LET&apos;S BUILD SOMETHING MEANINGFUL</p>
              <h2>Have a business challenge in mind?</h2>
              <p>
                Tell us what you want to achieve. Let&apos;s explore how the
                right digital solution can help move your business forward.
              </p>
            </div>
            <Link href="/contact" className="button-primary">
              Discuss your project <span aria-hidden="true">↗</span>
            </Link>
          </section>
</main>

<div className="trafficpeak-promo">
        <div className="trafficpeak-promo-inner">
          <span className="trafficpeak-promo-message">
            Want more visitors to your website?
          </span>
          <a
            href="https://panel.trafficpeak.io/sign-up?ref=9a3db801-38ab-4e2f-b9d7-02f203b3bf67"
            target="_blank"
            rel="noopener noreferrer"
            className="trafficpeak-promo-button"
          >
            Grow Your Website Traffic
            <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>

<div className="advertise-promo">
        <div className="advertise-promo-inner">
          <div className="advertise-book-card">
            <Image
              src="/images/being-black-neon-futures.jpg"
              alt="Being Black: Neon Futures book cover"
              width={450}
              height={650}
              sizes="150px"
              className="advertise-book-cover"
            />
            <a
              href="https://a.co/d/05elz9fR"
              target="_blank"
              rel="noopener noreferrer"
              className="advertise-book-buy"
              aria-label="Buy featured book 1 on Amazon"
            >
              Buy <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="advertise-promo-content">
            <div className="advertise-promo-copy">
              <span className="advertise-promo-eyebrow">GROW YOUR REACH</span>
              <h2>Want to advertise with us?</h2>
              <p>
                Put your brand, product or service in front of our audience.
                Tell us what you would like to promote and our team will get
                back to you to discuss suitable advertising opportunities.
              </p>
            </div>
            <Link
              href={`/contact?service=Advertise&message=${encodeURIComponent(
                "Hello KEITIEM DIGITAL LABS,\n\nI am interested in advertising with you. Please find my initial details below:\n\nBusiness / brand name:\nWebsite or social media link:\nProduct or service I want to promote:\nTarget audience:\nAdvertising goals:\nPreferred advertising placement or format:\nCampaign duration or preferred dates:\nEstimated advertising budget:\n\nPlease share your available advertising opportunities, rates and next steps. I would be happy to discuss the best way to work together.\n\nThank you."
              )}`}
              className="advertise-promo-button"
            >
              Advertise with us
              <span aria-hidden="true">↗</span>
            </Link>
            <div className="advertise-promo-visits">
              <TotalVisits />
            </div>
          </div>

          <div className="advertise-book-card">
            <Image
              src="/images/abominable-cat-headed-chaos.jpg"
              alt="Abominable: Cat-Headed Chaos book cover"
              width={450}
              height={650}
              sizes="150px"
              className="advertise-book-cover"
            />
            <a
              href="https://a.co/d/01bVyqbW"
              target="_blank"
              rel="noopener noreferrer"
              className="advertise-book-buy"
              aria-label="Buy featured book 2 on Amazon"
            >
              Buy <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>

<SiteFooter />
    </>
  );
}
