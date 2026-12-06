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
        </section>
      </main>
    </>
  );
}
