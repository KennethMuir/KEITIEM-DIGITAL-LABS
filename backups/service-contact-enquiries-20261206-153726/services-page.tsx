import type { Metadata } from "next";
import InnerPage from "@/components/inner-page";

export const metadata: Metadata = {
  title: "Digital Business Services | KEITIEM DIGITAL LABS",
  description:
    "Explore website maintenance, digital marketing, CRM and lead management, content management, business automation and digital strategy services from KEITIEM DIGITAL LABS.",
  alternates: {
    canonical: "/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Digital Business Services | KEITIEM DIGITAL LABS",
    description:
      "Practical digital services that help businesses attract customers, improve operations and grow.",
    url: "https://keitiemdigitallabs.com/services",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Business Services | KEITIEM DIGITAL LABS",
    description:
      "Practical digital services that help businesses attract customers, improve operations and grow.",
  },
};

export default function ServicesPage() {
  return (
    <InnerPage
      eyebrow="OUR SERVICES"
      title={
        <>
          Digital support for
          <br />
          <span className="gradient-text">real business needs.</span>
        </>
      }
      description="Beyond websites and digital products, we help businesses manage their online presence, connect with customers and make everyday operations work better."
    >
      <div className="services-page">
        <section className="inner-section section-shell">
          <div className="services-intro">
            <h2>Practical solutions. Clear business value.</h2>
            <p>
              Every business has different priorities. You may need to keep
              an existing website working properly, reach more potential
              customers, organise enquiries or reduce repetitive tasks.
              We help identify the right digital approach and put it to work.
            </p>
          </div>

          <div className="services-detail-grid">
            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--website-care" aria-hidden="true" />
              <span className="service-detail-number">01 / WEBSITE SUPPORT</span>
              <h3>Website Care &amp; Maintenance</h3>

              <h4>The business challenge</h4>
              <p>
                A business website can become outdated, slow or unreliable
                when nobody is responsible for updates, security checks,
                backups and routine improvements.
              </p>

              <h4>How we help</h4>
              <p>
                We provide ongoing website support, content updates,
                performance checks, security maintenance and appropriate
                backup practices to keep your digital presence in good shape.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  A more dependable website, fewer avoidable technical
                  disruptions and more time to focus on serving customers.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A hotel updates its room offers and contact details regularly.
                Instead of leaving outdated information online, it has a
                reliable process for keeping the website current.
              </p>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--digital-marketing" aria-hidden="true" />
              <span className="service-detail-number">02 / CUSTOMER REACH</span>
              <h3>Digital Marketing &amp; Media Buying</h3>

              <h4>The business challenge</h4>
              <p>
                A good product or service can remain undiscovered when the
                business is not reaching the people most likely to need it.
              </p>

              <h4>How we help</h4>
              <p>
                We help plan digital campaigns, prepare campaign assets,
                identify relevant audiences and manage paid media activity
                across suitable advertising platforms.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  More focused audience reach, clearer campaign objectives
                  and a better basis for understanding marketing performance.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A new restaurant wants to promote a lunch menu to nearby
                professionals. A targeted campaign can introduce the offer
                to a relevant local audience rather than relying only on
                people who already follow its social pages.
              </p>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--crm-lead-management" aria-hidden="true" />
              <span className="service-detail-number">03 / CUSTOMER RELATIONSHIPS</span>
              <h3>CRM &amp; Lead Management</h3>

              <h4>The business challenge</h4>
              <p>
                Customer enquiries can become scattered across calls,
                WhatsApp conversations, email and spreadsheets. Important
                follow-ups may be delayed or missed.
              </p>

              <h4>How we help</h4>
              <p>
                We help implement or configure customer relationship
                management workflows to organise contacts, record enquiries,
                assign follow-ups and track progress through a sales process.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  Better visibility of prospective customers, more organised
                  follow-ups and a clearer picture of your sales pipeline.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A property agency receives enquiries about several listings.
                A CRM can help its team record each prospective buyer,
                identify the property of interest and see which enquiries
                still need a response.
              </p>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--content-brand-management" aria-hidden="true" />
              <span className="service-detail-number">04 / BRAND PRESENCE</span>
              <h3>Content &amp; Brand Management</h3>

              <h4>The business challenge</h4>
              <p>
                Inconsistent visuals, irregular updates and unclear messaging
                can make a business look different across its website and
                social channels.
              </p>

              <h4>How we help</h4>
              <p>
                We help organise brand assets, plan useful content, maintain
                consistent messaging and support the presentation of your
                business across selected digital platforms.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  A more recognisable brand, clearer communication and a
                  more consistent experience for potential customers.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A professional services firm wants its website, LinkedIn
                page and marketing materials to communicate the same services
                and visual identity. A coordinated content approach helps
                bring those touchpoints together.
              </p>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--business-automation" aria-hidden="true" />
              <span className="service-detail-number">05 / SMARTER OPERATIONS</span>
              <h3>Business Automation &amp; Integrations</h3>

              <h4>The business challenge</h4>
              <p>
                Staff may spend valuable time copying information between
                tools, sending repetitive messages or manually preparing
                routine reports.
              </p>

              <h4>How we help</h4>
              <p>
                We identify suitable repetitive workflows and connect
                compatible systems using automation, APIs and integrations
                where appropriate.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  Less repetitive administration, fewer manual hand-offs
                  and more time for work that needs human attention.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                When a customer submits an enquiry form, an integrated
                workflow could notify the right team member, record the
                enquiry and send an acknowledgement without requiring
                someone to copy the details manually.
              </p>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--digital-strategy" aria-hidden="true" />
              <span className="service-detail-number">06 / DIGITAL DIRECTION</span>
              <h3>Digital Strategy &amp; Advisory</h3>

              <h4>The business challenge</h4>
              <p>
                Businesses can spend money on software, websites or
                advertising without first understanding which problem
                needs solving or which investment should come first.
              </p>

              <h4>How we help</h4>
              <p>
                We help assess your goals, existing digital tools, customer
                journey and operational challenges, then recommend practical
                priorities and an achievable direction.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  Better-informed decisions, clearer priorities and a
                  technology plan connected to actual business needs.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A growing retailer is considering a new website, inventory
                software and online advertising. A digital review can help
                determine which gap is most urgent and how the investments
                should fit together.
              </p>
            </article>
          </div>

          <p className="services-note">
            The scenarios above are illustrative examples of how these
            services may be applied. The right solution depends on each
            business, its goals and its existing systems.
          </p>
        </section>
      </div>
    </InnerPage>
  );
}
