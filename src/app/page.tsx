import Image from "next/image";
import Link from "next/link";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import TotalVisits from "@/components/total-visits";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

<main className="home-divisions-page">
        <section className="home-divisions section-shell">
          <div className="home-divisions-heading">
            <div className="home-market-intro">
              <p className="home-market-intro-question">
                DIGITAL SOLUTIONS FOR AMBITIOUS BUSINESSES
              </p>
              <p className="home-market-intro-copy">
                From Kenya to the global market, we design and develop websites,
                e-commerce platforms, custom software and business systems that
                help organisations launch, operate smarter and grow. We turn
                business challenges into practical digital solutions built
                around your goals.
              </p>
            </div>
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
              <article className="home-industry-card">
                <span className="home-industry-number">01</span>
                <h3>Real Estate &amp; Property</h3>
                <p>
                  Property websites, listing platforms, lead generation
                  experiences and property management systems.
                </p>
              </article>

              <article className="home-industry-card">
                <span className="home-industry-number">02</span>
                <h3>Hospitality &amp; Lifestyle</h3>
                <p>
                  Digital experiences for hotels, restaurants, wellness
                  brands and service-based businesses.
                </p>
              </article>

              <article className="home-industry-card">
                <span className="home-industry-number">03</span>
                <h3>Retail &amp; E-Commerce</h3>
                <p>
                  Online stores, product catalogues, payment experiences
                  and order management solutions.
                </p>
              </article>

              <article className="home-industry-card">
                <span className="home-industry-number">04</span>
                <h3>Professional &amp; Enterprise</h3>
                <p>
                  Corporate websites, internal business systems,
                  workflow automation and integrations.
                </p>
              </article>
            </div>
          </section>

          <div className="home-additional-services">
            <div className="home-additional-heading">
              <p className="eyebrow">02 / ADDITIONAL SERVICES</p>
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
                KEITIEM DIGITAL LABS offers free professional website design
                and development to qualifying Christian non-profit churches,
                ministries and groups. We believe organisations serving their
                communities should have access to a professional online
                presence without the burden of professional design and
                development fees.
              </p>

              <h3>What the initiative covers</h3>
              <ul>
                <li>Website planning, design and development</li>
                <li>Responsive pages for mobile, tablet and desktop</li>
                <li>Church, ministry and organisation information</li>
                <li>Events, programmes, announcements and media</li>
                <li>Contact, enquiry and prayer request forms</li>
                <li>Giving and donation information, where required</li>
              </ul>

              <h3>What the organisation pays for</h3>
              <p>
                Professional design and development fees are waived for
                qualifying organisations. Third-party provider charges are
                not included. The organisation remains responsible for its
                domain registration, hosting, paid integrations, email
                services and any other external services it chooses to use.
              </p>

              <h3>Explore international provider pricing</h3>
              <p>
                These links allow you to compare domain registration and
                hosting costs directly with providers. Prices, renewal rates,
                billing periods, taxes and plan restrictions vary.
              </p>
              <ul className="ministry-provider-links">
                <li>
                  <a href="https://www.namecheap.com/domains/" target="_blank" rel="noopener noreferrer">
                    Namecheap — domain pricing ↗
                  </a>
                </li>
                <li>
                  <a href="https://pricing.registrar.cloudflare.com/" target="_blank" rel="noopener noreferrer">
                    Cloudflare — domain pricing ↗
                  </a>
                </li>
                <li>
                  <a href="https://www.hostinger.com/pricing" target="_blank" rel="noopener noreferrer">
                    Hostinger — hosting plans ↗
                  </a>
                </li>
                <li>
                  <a href="https://vercel.com/pricing" target="_blank" rel="noopener noreferrer">
                    Vercel — hosting plans ↗
                  </a>
                </li>
              </ul>
              <p className="ministry-initiative-note">
                Please note: Vercel&apos;s free Hobby plan is restricted to
                personal, non-commercial use. Organisations should check
                the applicable plan terms before choosing a hosting provider.
              </p>

              <h3>Who can apply?</h3>
              <p>
                This initiative is specifically for qualifying Christian
                non-profit churches, ministries and groups. It does not
                cover for-profit businesses, including churches or ministries
                operating as commercial businesses. Eligibility and project
                scope will be discussed before work begins.
              </p>

              <Link href="/contact?service=Christian%20non-profit%20Website%20Initiative&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20we%20are%20a%20Christian%20non-profit%20church%2C%20ministry%20or%20group%20interested%20in%20your%20website%20initiative.%20Our%20organisation%20is%20%5Borganisation%20name%5D.%20We%20confirm%20that%20we%20operate%20on%20a%20non-profit%20basis.%20Our%20mission%20is%20%5Bdescribe%20our%20mission%20and%20the%20community%20we%20serve%5D.%20We%20need%20help%20with%20%5Bdescribe%20the%20website%2C%20pages%20and%20features%20required%5D.%20Our%20intended%20audience%20is%20%5Bdescribe%20who%20we%20serve%5D.%20We%20would%20appreciate%20discussing%20the%20project%20scope%20and%20the%20third-party%20domain%2C%20hosting%20and%20other%20provider%20costs%20we%20would%20need%20to%20cover." className="button-primary ministry-initiative-button">
                Enquire about the initiative <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
            <Link href="/services" className="home-services-all">
              View all services <span aria-hidden="true">↗</span>
            </Link>
          </div>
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
