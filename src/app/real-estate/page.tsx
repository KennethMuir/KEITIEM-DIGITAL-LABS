import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Estate Website Design & Property Software",
  description:
    "Digital solutions for property developers, real estate agencies and property managers. We build property websites, lead generation experiences and custom business systems.",
  alternates: {
    canonical: "/real-estate",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Digital Solutions for Real Estate Businesses",
    description:
      "Property websites, lead generation experiences and custom digital systems for developers, agencies and property businesses.",
    url: "https://keitiemdigitallabs.com/real-estate",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Real Estate Website Design & Property Software",
    description:
      "Websites and practical digital systems for property businesses.",
  },
};

const solutions = [
  {
    number: "01",
    title: "Property and development websites",
    description:
      "Present developments, residential communities and commercial properties through professional websites designed to communicate value and encourage enquiries.",
    features: [
      "Development and project landing pages",
      "Property galleries and image showcases",
      "Location, amenities and lifestyle information",
      "Enquiry and viewing request forms",
    ],
  },
  {
    number: "02",
    title: "Real estate agency websites",
    description:
      "Create a professional digital presence for your agency and give prospective buyers, sellers and tenants a clearer way to discover your services.",
    features: [
      "Property listing and category experiences",
      "Property detail pages",
      "Buyer, seller and tenant enquiries",
      "Agent and agency information",
    ],
  },
  {
    number: "03",
    title: "Lead generation and enquiry management",
    description:
      "Make it easier to receive, organise and follow up on enquiries from people interested in your properties and services.",
    features: [
      "Structured property enquiry forms",
      "Viewing and consultation requests",
      "Lead capture and organisation",
      "CRM and follow-up workflows",
    ],
  },
  {
    number: "04",
    title: "Custom property business systems",
    description:
      "When existing tools no longer fit your operations, we can develop software around your business processes and requirements.",
    features: [
      "Property and portfolio management workflows",
      "Internal dashboards and reporting",
      "Staff accounts and role-based access",
      "Custom integrations and automation",
    ],
  },
];

const businessTypes = [
  {
    number: "01",
    title: "Property developers",
    description:
      "Showcase developments, communicate project information and generate enquiries from prospective buyers and investors.",
  },
  {
    number: "02",
    title: "Real estate agencies",
    description:
      "Build a professional online presence, present property listings and create clearer customer enquiry journeys.",
  },
  {
    number: "03",
    title: "Property managers",
    description:
      "Explore digital workflows for managing property information, enquiries, teams and recurring operational tasks.",
  },
  {
    number: "04",
    title: "Property investment businesses",
    description:
      "Present investment opportunities, development information and business services through structured digital experiences.",
  },
];

const process = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your property business, audience, objectives and existing processes.",
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Define the pages, features, workflows and technology needed for the project.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "Design, develop and test the solution across mobile, tablet and desktop.",
  },
  {
    number: "04",
    title: "Launch & support",
    description:
      "Prepare the solution for launch and discuss ongoing improvements and support.",
  },
];

export default function RealEstatePage() {
  return (
    <InnerPage
      eyebrow="REAL ESTATE & PROPERTY TECHNOLOGY"
      title={
        <>
          Digital solutions for the <span className="gradient-text">business of property.</span>
        </>
      }
      description="Your digital presence should do more than display properties. It should communicate value, build confidence and make it easier for the right people to connect with your business."
    >
      <div className="real-estate-page">
        <section className="inner-section section-shell real-estate-intro">
          <div className="inner-section-heading">
            <span className="eyebrow">PROPERTY MEETS TECHNOLOGY</span>
            <h2>
              Build a stronger property business with{" "}
              <span className="gradient-text">the right digital foundations.</span>
            </h2>
            <p>
              Property businesses have different needs. A developer may need
              to present a new development, an agency may need to organise
              property enquiries, while a property manager may need better
              internal workflows.
            </p>
            <p>
              KEITIEM DIGITAL LABS brings website design, software development
              and practical business technology together to help address
              these needs.
            </p>
          </div>

          <div className="real-estate-intro-points">
            <div>
              <span>01</span>
              <strong>Present your properties professionally</strong>
              <p>Communicate developments, listings and services clearly.</p>
            </div>
            <div>
              <span>02</span>
              <strong>Make enquiries easier to manage</strong>
              <p>Create more organised ways to receive and follow up leads.</p>
            </div>
            <div>
              <span>03</span>
              <strong>Support the way your business operates</strong>
              <p>Explore systems that respond to your actual workflows.</p>
            </div>
          </div>
        </section>

        <section className="inner-band real-estate-solutions">
          <div className="section-shell">
            <div className="inner-section-heading">
              <span className="eyebrow">WHAT WE CAN BUILD</span>
              <h2>
                Digital tools for every stage of{" "}
                <span className="gradient-text">your property journey.</span>
              </h2>
              <p>
                Start with the digital presence you need today and expand
                into more connected business systems as your requirements
                develop.
              </p>
            </div>

            <div className="real-estate-solution-grid">
              {solutions.map((solution) => (
                <article className="real-estate-solution-card" key={solution.number}>
                  <span className="real-estate-card-number">{solution.number}</span>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <ul>
                    {solution.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 size={16} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="inner-section section-shell real-estate-audience">
          <div className="inner-section-heading">
            <span className="eyebrow">WHO WE WORK WITH</span>
            <h2>
              Solutions shaped around{" "}
              <span className="gradient-text">your kind of property business.</span>
            </h2>
          </div>

          <div className="real-estate-audience-grid">
            {businessTypes.map((business) => (
              <article key={business.number}>
                <span>{business.number}</span>
                <h3>{business.title}</h3>
                <p>{business.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="inner-band real-estate-approach">
          <div className="section-shell">
            <div className="inner-section-heading">
              <span className="eyebrow">HOW WE WORK</span>
              <h2>
                From business requirements to{" "}
                <span className="gradient-text">a working solution.</span>
              </h2>
            </div>

            <div className="real-estate-process-grid">
              {process.map((step) => (
                <article key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="inner-section section-shell real-estate-capabilities">
          <div className="split-content">
            <div>
              <span className="eyebrow">CONNECTED DIGITAL CAPABILITIES</span>
              <h2>
                More than a website.{" "}
                <span className="gradient-text">A practical technology partner.</span>
              </h2>
            </div>
            <div>
              <p className="large-copy">
                Your website, customer enquiries and internal business
                processes should support one another. We can help you
                identify opportunities to connect these areas through
                suitable digital tools and integrations.
              </p>
              <ul className="check-list">
                <li><CheckCircle2 size={17} /> Responsive website experiences</li>
                <li><CheckCircle2 size={17} /> CRM and lead management</li>
                <li><CheckCircle2 size={17} /> Custom software and dashboards</li>
                <li><CheckCircle2 size={17} /> Business automation and integrations</li>
              </ul>
              <p>
                Explore our{" "}
                <Link href="/web-design" className="text-link">web design services</Link>,
                {" "}
                <Link href="/saas-ecommerce" className="text-link">software development capabilities</Link>
                {" "}and{" "}
                <Link href="/services" className="text-link">business technology services</Link>.
              </p>
            </div>
          </div>
        </section>

        <section className="real-estate-enquiry">
          <div className="section-shell real-estate-enquiry-inner">
            <span className="eyebrow">LET&apos;S DISCUSS YOUR PROPERTY BUSINESS</span>
            <h2>
              What would you like your{" "}
              <span className="gradient-text">business to do better?</span>
            </h2>
            <p>
              Tell us about your development, agency or property management
              requirements. We can discuss the right website, software or
              digital workflow for your goals.
            </p>
            <div className="real-estate-enquiry-actions">
              <Link
                href="/contact?service=Web%20Design&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20a%20digital%20solution%20for%20my%20property%20business.%20My%20business%20is%20%5Bproperty%20developer%2C%20real%20estate%20agency%2C%20property%20manager%20or%20other%5D.%20I%20would%20like%20to%20discuss%20a%20professional%20website%2C%20property%20presentation%2C%20lead%20generation%20and%20the%20features%20that%20would%20support%20my%20business."
                className="button-primary"
              >
                Discuss a property website <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/contact?service=CRM%20%26%20Lead%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20CRM%20and%20lead%20management%20for%20my%20property%20business.%20Our%20current%20process%20for%20handling%20property%20enquiries%20is%20%5Bdescribe%20your%20process%5D.%20We%20would%20like%20to%20improve%20%5Blead%20capture%2C%20follow-up%2C%20viewing%20requests%2C%20reporting%20or%20other%5D."
                className="real-estate-secondary-link"
              >
                Discuss lead management <ArrowUpRight size={17} />
              </Link>
              <Link
                href="/contact?service=SaaS%20Development&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20am%20interested%20in%20custom%20software%20for%20my%20property%20business.%20The%20workflow%20or%20business%20problem%20I%20want%20to%20address%20is%20%5Bdescribe%20it%5D.%20The%20users%20and%20features%20I%20have%20in%20mind%20are%20%5Bdescribe%20them%5D."
                className="real-estate-secondary-link"
              >
                Discuss custom software <ArrowUpRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </InnerPage>
  );
}
