import Link from "next/link";
import SiteHeader from "@/components/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader />

      <main className="home-divisions-page">
        <section className="home-divisions section-shell">
          <div className="home-divisions-heading">
            <p className="eyebrow">01 / WHAT WE DO</p>

            <h1>
              Two ways to make
              <br />
              your next move count.
            </h1>

            <p className="home-divisions-intro">
              Different challenges. One commitment: creating digital
              solutions that make a real difference to your business.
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

            <Link href="/services" className="home-services-all">
              View all services <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
