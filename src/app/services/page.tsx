import type { Metadata } from "next";
import Link from "next/link";
import InnerPage from "@/components/inner-page";

export const metadata: Metadata = {
  title: "Digital Business Services",
  description:
    "Explore website design, SaaS development, e-commerce, digital marketing, CRM, website maintenance, business automation and digital strategy services from KEITIEM DIGITAL LABS.",
  alternates: {
    canonical: "/services",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Digital Business Services",
    description:
      "Practical digital services that help businesses attract customers, improve operations and grow.",
    url: "https://keitiemdigitallabs.com/services",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Business Services",
    description:
      "Practical digital services that help businesses attract customers, improve operations and grow.",
  },
};

const serviceGroups = [
  {
    number: "01",
    eyebrow: "BUILD YOUR DIGITAL FOUNDATION",
    title: "Digital foundations.",
    description:
      "Create the digital platforms your business needs to present its value, deliver services and serve customers.",
    services: [
      {
        number: "07",
        category: "WEBSITE DESIGN",
        title: "Website Design & Development",
        image: "service-image--web-design",
        challenge:
          "Potential customers often research a business online before making contact. An outdated, confusing or missing website can make it difficult for them to understand what you offer or take the next step.",
        help:
          "We design and develop responsive websites tailored to your brand, audience and business objectives. This includes thoughtful page layouts, clear messaging, mobile-friendly experiences and useful enquiry features.",
        benefit:
          "A professional online presence that communicates your value, builds credibility and gives potential customers a clear way to engage.",
        example:
          "A hotel wants prospective guests to explore its rooms, facilities, location and offers. A well-structured website can present that information clearly and make it easier for visitors to submit booking enquiries.",
        href: "/contact?service=Website%20Care%20%26%20Maintenance&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20website%20care%20and%20maintenance.%20I%20would%20like%20help%20keeping%20my%20website%20updated%2C%20secure%2C%20backed%20up%20and%20performing%20reliably.%20My%20website%20is%20%5Binsert%20website%20address%5D.%20I%20would%20also%20like%20to%20discuss%20the%20support%20required%20and%20available%20maintenance%20options.",
      },
      {
        number: "08",
        category: "CUSTOM SOFTWARE",
        title: "SaaS Development",
        image: "service-image--saas-development",
        challenge:
          "Some businesses outgrow spreadsheets and disconnected tools. Their processes may require several manual steps, while generic software may not support the way their teams actually work.",
        help:
          "We design and develop custom software platforms and Software-as-a-Service solutions around specific business workflows. Depending on the project, these may include user accounts, dashboards, role-based access, subscriptions, reporting and automated processes.",
        benefit:
          "Software built around your operations, better organised information and a more consistent way to deliver services or manage internal processes.",
        example:
          "A training organisation manages learners, course enrolments, payments and progress using separate spreadsheets. A custom platform could bring these activities into one organised system with appropriate access for staff and learners.",
        href: "/contact?service=Digital%20Marketing%20%26%20Media%20Buying&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20digital%20marketing%20and%20media%20buying.%20I%20would%20like%20help%20promoting%20my%20business%2C%20reaching%20relevant%20audiences%20and%20generating%20enquiries%20through%20digital%20campaigns.%20My%20business%20is%20%5Bdescribe%20your%20business%5D%2C%20and%20my%20main%20marketing%20goal%20is%20%5Bdescribe%20your%20goal%5D.%20I%20would%20appreciate%20discussing%20a%20suitable%20campaign%20approach.",
      },
      {
        number: "09",
        category: "ONLINE COMMERCE",
        title: "E-commerce Development",
        image: "service-image--ecommerce-development",
        challenge:
          "Customers increasingly expect to discover products online, compare options and place orders conveniently. Businesses relying only on physical visits or social media messages may struggle to manage products and orders as they grow.",
        help:
          "We build online shopping experiences with product catalogues, product details, shopping carts, checkout flows and suitable payment integrations. Order management and other features can be incorporated according to your requirements.",
        benefit:
          "A convenient digital storefront, a more organised purchasing journey and an additional channel through which customers can discover and buy your products.",
        example:
          "A fashion retailer wants customers to browse collections, select sizes and colours, add products to a cart and place orders online. An e-commerce store can bring that journey together while helping the business manage products and incoming orders.",
        href: "/contact?service=CRM%20%26%20Lead%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20CRM%20and%20lead%20management.%20I%20would%20like%20a%20better%20way%20to%20capture%20enquiries%2C%20organise%20customer%20information%2C%20assign%20follow-ups%20and%20track%20potential%20customers.%20My%20current%20process%20is%20%5Bdescribe%20how%20you%20manage%20enquiries%5D.%20I%20would%20like%20to%20discuss%20a%20solution%20that%20fits%20my%20business.",
      },
    ],
  },
  {
    number: "02",
    eyebrow: "REACH AND SERVE YOUR CUSTOMERS",
    title: "Customer growth.",
    description:
      "Make it easier for the right people to discover your business, understand your offering and continue the conversation.",
    services: [
      {
        number: "02",
        category: "CUSTOMER REACH",
        title: "Digital Marketing & Media Buying",
        image: "service-image--digital-marketing",
        challenge:
          "A good product or service can remain undiscovered when a business is not reaching the people most likely to need it.",
        help:
          "We help plan digital campaigns, prepare campaign assets, identify relevant audiences and manage paid media activity across suitable advertising platforms.",
        benefit:
          "More focused audience reach, clearer campaign objectives and a better basis for understanding marketing performance.",
        example:
          "A new restaurant wants to promote a lunch menu to nearby professionals. A targeted campaign can introduce the offer to a relevant local audience rather than relying only on existing social media followers.",
        href: "/contact?service=Content%20%26%20Brand%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20content%20and%20brand%20management.%20I%20would%20like%20help%20maintaining%20a%20consistent%20brand%20identity%2C%20planning%20content%20and%20managing%20how%20my%20business%20communicates%20across%20its%20digital%20platforms.%20My%20business%20is%20%5Bdescribe%20your%20business%5D%2C%20and%20the%20platforms%20I%20use%20are%20%5Blist%20platforms%5D.%20I%20would%20like%20to%20discuss%20the%20support%20I%20need.",
      },
      {
        number: "03",
        category: "CUSTOMER RELATIONSHIPS",
        title: "CRM & Lead Management",
        image: "service-image--crm-lead-management",
        challenge:
          "Customer enquiries can become scattered across calls, WhatsApp conversations, email and spreadsheets. Important follow-ups may be delayed or missed.",
        help:
          "We help implement or configure customer relationship management workflows to organise contacts, record enquiries, assign follow-ups and track progress through a sales process.",
        benefit:
          "Better visibility of prospective customers, more organised follow-ups and a clearer picture of your sales pipeline.",
        example:
          "A property agency receives enquiries about several listings. A CRM can help its team record each prospective buyer, identify the property of interest and see which enquiries still need a response.",
        href: "/contact?service=Business%20Automation%20%26%20Integrations&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20business%20automation%20and%20integrations.%20I%20would%20like%20to%20reduce%20repetitive%20administrative%20tasks%20and%20connect%20the%20digital%20tools%20my%20business%20uses.%20The%20process%20I%20would%20most%20like%20to%20improve%20is%20%5Bdescribe%20the%20task%20or%20workflow%5D.%20I%20would%20appreciate%20discussing%20practical%20automation%20options.",
      },
      {
        number: "04",
        category: "BRAND PRESENCE",
        title: "Content & Brand Management",
        image: "service-image--content-brand-management",
        challenge:
          "Inconsistent visuals, irregular updates and unclear messaging can make a business look different across its website and social channels.",
        help:
          "We help organise brand assets, plan useful content, maintain consistent messaging and support the presentation of your business across selected digital platforms.",
        benefit:
          "A more recognisable brand, clearer communication and a more consistent experience for potential customers.",
        example:
          "A professional services firm wants its website, LinkedIn page and marketing materials to communicate the same services and visual identity. A coordinated content approach helps bring those touchpoints together.",
        href: "/contact?service=Digital%20Strategy%20%26%20Advisory&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20digital%20strategy%20and%20advisory.%20I%20would%20like%20guidance%20on%20choosing%20the%20right%20digital%20solutions%20and%20prioritising%20technology%20investments%20for%20my%20business.%20My%20current%20business%20goals%20and%20challenges%20are%20%5Bdescribe%20them%5D.%20I%20would%20appreciate%20discussing%20a%20practical%20digital%20direction.",
      },
    ],
  },
  {
    number: "03",
    eyebrow: "MAKE EVERYDAY WORK BETTER",
    title: "Business operations.",
    description:
      "Keep your digital presence dependable, reduce repetitive work and make technology decisions with a clearer sense of direction.",
    services: [
      {
        number: "01",
        category: "WEBSITE SUPPORT",
        title: "Website Care & Maintenance",
        image: "service-image--website-care",
        challenge:
          "A business website can become outdated, slow or unreliable when nobody is responsible for updates, security checks, backups and routine improvements.",
        help:
          "We provide ongoing website support, content updates, performance checks, security maintenance and appropriate backup practices to keep your digital presence in good shape.",
        benefit:
          "A more dependable website, fewer avoidable technical disruptions and more time to focus on serving customers.",
        example:
          "A hotel updates its room offers and contact details regularly. Instead of leaving outdated information online, it has a reliable process for keeping the website current.",
        href: "/contact?service=Web%20Design&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20website%20design%20and%20development.%20I%20would%20like%20a%20professional%2C%20responsive%20website%20for%20my%20business.%20My%20business%20is%20%5Bdescribe%20your%20business%5D%2C%20and%20the%20main%20purpose%20of%20the%20website%20is%20%5Bdescribe%20your%20goal%5D.%20I%20would%20like%20to%20discuss%20the%20pages%2C%20features%20and%20requirements.",
      },
      {
        number: "05",
        category: "SMARTER OPERATIONS",
        title: "Business Automation & Integrations",
        image: "service-image--business-automation",
        challenge:
          "Staff may spend valuable time copying information between tools, sending repetitive messages or manually preparing routine reports.",
        help:
          "We identify suitable repetitive workflows and connect compatible systems using automation, APIs and integrations where appropriate.",
        benefit:
          "Less repetitive administration, fewer manual hand-offs and more time for work that needs human attention.",
        example:
          "When a customer submits an enquiry form, an integrated workflow could notify the right team member, record the enquiry and send an acknowledgement without requiring someone to copy the details manually.",
        href: "/contact?service=SaaS%20Development&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20custom%20SaaS%20development.%20I%20would%20like%20to%20discuss%20building%20a%20software%20platform%20for%20my%20business.%20The%20problem%20I%20want%20to%20solve%20is%20%5Bdescribe%20the%20problem%5D.%20The%20main%20users%20would%20be%20%5Bdescribe%20the%20users%5D%2C%20and%20the%20features%20I%20have%20in%20mind%20are%20%5Bdescribe%20features%5D.",
      },
      {
        number: "06",
        category: "DIGITAL DIRECTION",
        title: "Digital Strategy & Advisory",
        image: "service-image--digital-strategy",
        challenge:
          "Businesses can spend money on software, websites or advertising without first understanding which problem needs solving or which investment should come first.",
        help:
          "We help assess your goals, existing digital tools, customer journey and operational challenges, then recommend practical priorities and an achievable direction.",
        benefit:
          "Better-informed decisions, clearer priorities and a technology plan connected to actual business needs.",
        example:
          "A growing retailer is considering a new website, inventory software and online advertising. A digital review can help determine which gap is most urgent and how the investments should fit together.",
        href: "/contact?service=E-commerce%20Development&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20e-commerce%20development.%20I%20would%20like%20to%20create%20an%20online%20store%20for%20my%20business.%20The%20products%20I%20sell%20are%20%5Bdescribe%20your%20products%5D.%20I%20would%20like%20to%20discuss%20product%20catalogues%2C%20shopping%20cart%2C%20checkout%2C%20payment%20integration%20and%20order%20management%20requirements.",
      },
    ],
  },
];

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
        <section className="services-overview section-shell">
          <div className="services-intro">
            <span className="services-kicker">WHAT WE DO</span>
            <h2>Practical solutions. Clear business value.</h2>
            <p>
              Every business has different priorities. You may need a stronger
              online presence, a better way to manage customer enquiries or
              software that makes everyday work easier. We help identify the
              right digital approach and put it to work.
            </p>
            <Link
              href="/contact"
              className="button-primary services-overview-button"
            >
              Tell us what your business needs
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="services-overview-stats" aria-label="Our service areas">
            <div>
              <strong>03</strong>
              <span>Service areas</span>
            </div>
            <div>
              <strong>09</strong>
              <span>Practical solutions</span>
            </div>
            <div>
              <strong>01</strong>
              <span>Business-focused approach</span>
            </div>
          </div>
        </section>

        <section className="services-catalogue section-shell">
          {serviceGroups.map((group) => (
            <div className="service-group" key={group.number}>
              <div className="service-group-heading">
                <span className="service-group-number">{group.number}</span>
                <div>
                  <span className="services-kicker">{group.eyebrow}</span>
                  <h2>{group.title}</h2>
                  <p>{group.description}</p>
                </div>
              </div>

              <div className="services-detail-grid">
                {group.services.map((service) => (
                  <article className="service-detail-card" key={service.number}>
                    <div
                      className={`service-detail-image service-image ${service.image}`}
                      aria-hidden="true"
                    />
                    <div className="service-card-content">
                      <span className="service-detail-number">
                        {service.number} / {service.category}
                      </span>
                      <h3>{service.title}</h3>

                      <div className="service-description-block">
                        <h4>The business challenge</h4>
                        <p>{service.challenge}</p>
                      </div>

                      <div className="service-description-block">
                        <h4>How we help</h4>
                        <p>{service.help}</p>
                      </div>

                      <div className="service-benefit">
                        <h4>What this means for you</h4>
                        <p>{service.benefit}</p>
                      </div>

                      <details className="service-example">
                        <summary>See a practical example</summary>
                        <p>{service.example}</p>
                      </details>

                      <Link
                        href={service.href}
                        className="button-primary service-contact-button"
                      >
                        Discuss this service
                        <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}

          <p className="services-note">
            The scenarios above are illustrative examples of how these
            services may be applied. The right solution depends on each
            business, its goals and its existing systems.
          </p>
        </section>

        <section className="services-process section-shell">
          <div className="services-process-heading">
            <span className="services-kicker">HOW WE WORK</span>
            <h2>A clear path from challenge to solution.</h2>
            <p>
              We start with what your business needs, then identify a practical
              way to move forward.
            </p>
          </div>

          <div className="services-process-grid">
            <article>
              <span>01</span>
              <h3>Understand</h3>
              <p>
                We learn about your business, your objectives and the challenge
                you want to address.
              </p>
            </article>
            <article>
              <span>02</span>
              <h3>Plan</h3>
              <p>
                We identify an appropriate approach, useful features and
                realistic project priorities.
              </p>
            </article>
            <article>
              <span>03</span>
              <h3>Build</h3>
              <p>
                We design, develop or configure the solution around the agreed
                requirements.
              </p>
            </article>
            <article>
              <span>04</span>
              <h3>Improve</h3>
              <p>
                Where ongoing support is required, we help maintain and improve
                the solution as needs evolve.
              </p>
            </article>
          </div>
        </section>

        <section className="services-closing section-shell">
          <div>
            <span className="services-kicker">LET&apos;S MOVE YOUR BUSINESS FORWARD</span>
            <h2>Have a challenge in mind?</h2>
            <p>
              Tell us what you are trying to achieve. We can discuss the
              requirements and identify a suitable next step.
            </p>
          </div>
          <Link href="/contact" className="button-primary">
            Start a conversation <span aria-hidden="true">↗</span>
          </Link>
        </section>

        <section className="ministry-initiative">
          <div className="ministry-initiative-copy">
            <p className="ministry-initiative-eyebrow">
              A SPECIAL INITIATIVE / FAITH &amp; COMMUNITY
            </p>
            <h2>Websites for Christian Non-Profits.</h2>
            <p className="ministry-initiative-intro">
              Professional website design and development for qualifying
              churches, ministries and Christian organisations.
            </p>
          </div>
          <Link
            href="/nonprofit"
            className="button-primary ministry-initiative-button"
          >
            Explore the initiative <span aria-hidden="true">↗</span>
          </Link>
        </section>
      </div>
    </InnerPage>
  );
}