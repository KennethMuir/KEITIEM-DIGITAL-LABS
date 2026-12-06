import type { Metadata } from "next";
import Link from "next/link";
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
              <Link
                href="/contact?service=Website%20Care%20%26%20Maintenance&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20website%20care%20and%20maintenance.%20I%20would%20like%20help%20keeping%20my%20website%20updated%2C%20secure%2C%20backed%20up%20and%20performing%20reliably.%20My%20website%20is%20%5Binsert%20website%20address%5D.%20I%20would%20also%20like%20to%20discuss%20the%20support%20required%20and%20available%20maintenance%20options."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link></article>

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
            
              <Link
                href="/contact?service=Digital%20Marketing%20%26%20Media%20Buying&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20digital%20marketing%20and%20media%20buying.%20I%20would%20like%20help%20promoting%20my%20business%2C%20reaching%20relevant%20audiences%20and%20generating%20enquiries%20through%20digital%20campaigns.%20My%20business%20is%20%5Bdescribe%20your%20business%5D%2C%20and%20my%20main%20marketing%20goal%20is%20%5Bdescribe%20your%20goal%5D.%20I%20would%20appreciate%20discussing%20a%20suitable%20campaign%20approach."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link></article>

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
            
              <Link
                href="/contact?service=CRM%20%26%20Lead%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20CRM%20and%20lead%20management.%20I%20would%20like%20a%20better%20way%20to%20capture%20enquiries%2C%20organise%20customer%20information%2C%20assign%20follow-ups%20and%20track%20potential%20customers.%20My%20current%20process%20is%20%5Bdescribe%20how%20you%20manage%20enquiries%5D.%20I%20would%20like%20to%20discuss%20a%20solution%20that%20fits%20my%20business."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link></article>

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
            
              <Link
                href="/contact?service=Content%20%26%20Brand%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20content%20and%20brand%20management.%20I%20would%20like%20help%20maintaining%20a%20consistent%20brand%20identity%2C%20planning%20content%20and%20managing%20how%20my%20business%20communicates%20across%20its%20digital%20platforms.%20My%20business%20is%20%5Bdescribe%20your%20business%5D%2C%20and%20the%20platforms%20I%20use%20are%20%5Blist%20platforms%5D.%20I%20would%20like%20to%20discuss%20the%20support%20I%20need."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link></article>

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
            
              <Link
                href="/contact?service=Business%20Automation%20%26%20Integrations&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20business%20automation%20and%20integrations.%20I%20would%20like%20to%20reduce%20repetitive%20administrative%20tasks%20and%20connect%20the%20digital%20tools%20my%20business%20uses.%20The%20process%20I%20would%20most%20like%20to%20improve%20is%20%5Bdescribe%20the%20task%20or%20workflow%5D.%20I%20would%20appreciate%20discussing%20practical%20automation%20options."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link></article>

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
            
              <Link
                href="/contact?service=Digital%20Strategy%20%26%20Advisory&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20digital%20strategy%20and%20advisory.%20I%20would%20like%20guidance%20on%20choosing%20the%20right%20digital%20solutions%20and%20prioritising%20technology%20investments%20for%20my%20business.%20My%20current%20business%20goals%20and%20challenges%20are%20%5Bdescribe%20them%5D.%20I%20would%20appreciate%20discussing%20a%20practical%20digital%20direction."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link></article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--web-design" aria-hidden="true" />
              <span className="service-detail-number">07 / WEBSITE DESIGN</span>
              <h3>Website Design &amp; Development</h3>

              <h4>The business challenge</h4>
              <p>
                Potential customers often research a business online before
                making contact. An outdated, confusing or missing website can
                make it difficult for them to understand what the business
                offers, trust its services or take the next step.
              </p>

              <h4>How we help</h4>
              <p>
                We design and develop responsive, professional websites
                tailored to your brand, audience and business objectives.
                This includes thoughtful page layouts, clear messaging,
                mobile-friendly experiences and useful enquiry features.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  A professional online presence that builds credibility,
                  communicates your value and gives potential customers
                  a clear way to engage with your business.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A hotel wants prospective guests to explore its rooms,
                facilities, location and offers. A well-structured website
                can present that information clearly and make it easier
                for visitors to submit booking enquiries.
              </p>

              <Link
                href="/contact?service=Web%20Design&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20website%20design%20and%20development.%20I%20would%20like%20a%20professional%2C%20responsive%20website%20for%20my%20business.%20My%20business%20is%20%5Bdescribe%20your%20business%5D%2C%20and%20the%20main%20purpose%20of%20the%20website%20is%20%5Bdescribe%20your%20goal%5D.%20I%20would%20like%20to%20discuss%20the%20pages%2C%20features%20and%20requirements."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--saas-development" aria-hidden="true" />
              <span className="service-detail-number">08 / CUSTOM SOFTWARE</span>
              <h3>SaaS Development</h3>

              <h4>The business challenge</h4>
              <p>
                Some businesses outgrow spreadsheets and disconnected tools.
                Their processes may require several manual steps, while
                generic software may not support the way their teams
                actually work.
              </p>

              <h4>How we help</h4>
              <p>
                We design and develop custom software platforms and
                Software-as-a-Service solutions around specific business
                workflows. Depending on the project, these may include
                user accounts, dashboards, role-based access, subscriptions,
                reporting and automated processes.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  Software built around your operations, better organised
                  information and a more consistent way to deliver services
                  or manage internal processes.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A training organisation manages learners, course enrolments,
                payments and progress using separate spreadsheets. A custom
                platform could bring these activities into one organised
                system with appropriate access for staff and learners.
              </p>

              <Link
                href="/contact?service=SaaS%20Development&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20custom%20SaaS%20development.%20I%20would%20like%20to%20discuss%20building%20a%20software%20platform%20for%20my%20business.%20The%20problem%20I%20want%20to%20solve%20is%20%5Bdescribe%20the%20problem%5D.%20The%20main%20users%20would%20be%20%5Bdescribe%20the%20users%5D%2C%20and%20the%20features%20I%20have%20in%20mind%20are%20%5Bdescribe%20features%5D."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link>
            </article>

            <article className="service-detail-card">
              <div className="service-detail-image service-image service-image--ecommerce-development" aria-hidden="true" />
              <span className="service-detail-number">09 / ONLINE COMMERCE</span>
              <h3>E-commerce Development</h3>

              <h4>The business challenge</h4>
              <p>
                Customers increasingly expect to discover products online,
                compare options and place orders conveniently. A business
                relying only on physical visits or social media messages
                may struggle to manage products, orders and customer
                enquiries as it grows.
              </p>

              <h4>How we help</h4>
              <p>
                We build online shopping experiences with product catalogues,
                product details, shopping carts, checkout flows and suitable
                payment integrations. We can also incorporate order
                management and other features according to your requirements.
              </p>

              <div className="service-benefit">
                <h4>What this means for you</h4>
                <p>
                  A convenient digital storefront, a more organised
                  purchasing journey and an additional channel through
                  which customers can discover and buy your products.
                </p>
              </div>

              <h4>Practical example</h4>
              <p>
                A fashion retailer wants customers to browse collections,
                select sizes and colours, add products to a cart and place
                orders online. An e-commerce store can bring that journey
                together while helping the business manage its products
                and incoming orders.
              </p>

              <Link
                href="/contact?service=E-commerce%20Development&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20e-commerce%20development.%20I%20would%20like%20to%20create%20an%20online%20store%20for%20my%20business.%20The%20products%20I%20sell%20are%20%5Bdescribe%20your%20products%5D.%20I%20would%20like%20to%20discuss%20product%20catalogues%2C%20shopping%20cart%2C%20checkout%2C%20payment%20integration%20and%20order%20management%20requirements."
                className="button-primary service-contact-button"
              >
                Discuss this service <span aria-hidden="true">↗</span>
              </Link>
            </article>
          </div>

          <p className="services-note">
            The scenarios above are illustrative examples of how these
            services may be applied. The right solution depends on each
            business, its goals and its existing systems.
          </p>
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
        </section>
      </div>
    </InnerPage>
  );
}
