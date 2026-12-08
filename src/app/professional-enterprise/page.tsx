import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Corporate Websites & Business Systems",
  description:
    "Corporate websites, custom business applications, CRM solutions, internal portals, workflow automation and system integrations for professional and growing organisations.",
  alternates: {
    canonical: "/professional-enterprise",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Corporate Websites & Business Systems",
    description:
      "Corporate websites, business applications, connected workflows and practical digital systems for professional organisations.",
    url: "https://keitiemdigitallabs.com/professional-enterprise",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
    locale: "en_KE",
  },
  twitter: {
    card: "summary",
    title: "Corporate Websites & Business Systems",
    description:
      "Websites, business systems, CRM and workflow automation for growing organisations.",
  },
};

const solutions = [
  {
    number: "01",
    title: "Corporate websites & digital platforms",
    description:
      "Give your organisation a professional digital presence that communicates what you do, builds confidence and makes it easier for people to engage with your business.",
    features: [
      "Corporate and professional service websites",
      "Service, team and company information",
      "Enquiry and consultation experiences",
      "Content management and website integrations",
    ],
  },
  {
    number: "02",
    title: "Custom business applications",
    description:
      "Develop practical digital tools around the way your organisation works, from internal portals to structured information and document management.",
    features: [
      "Internal portals and business applications",
      "Document and information management",
      "Dashboards and operational reporting",
      "User accounts and role-based access",
    ],
  },
  {
    number: "03",
    title: "CRM & client management",
    description:
      "Bring client information and follow-up activities into more organised workflows so your team can manage relationships and enquiries more effectively.",
    features: [
      "Client and contact management",
      "Lead capture and enquiry tracking",
      "Follow-up and communication workflows",
      "Activity visibility and reporting",
    ],
  },
  {
    number: "04",
    title: "Workflow automation & integrations",
    description:
      "Reduce repetitive administration and connect the digital tools your organisation relies on through workflows designed around your processes.",
    features: [
      "Business process automation",
      "Third-party software integrations",
      "Notifications and task workflows",
      "Connected data and reporting processes",
    ],
  },
];

const audiences = [
  {
    title: "Professional service firms",
    description:
      "Consultancies, legal practices, accounting firms and other service providers that need a credible digital presence and organised client processes.",
  },
  {
    title: "Growing businesses",
    description:
      "Established businesses looking to improve internal operations, customer management and the systems that support everyday work.",
  },
  {
    title: "Corporate organisations",
    description:
      "Organisations that need structured digital platforms, internal tools, information management and connected workflows.",
  },
  {
    title: "Entrepreneurs & new ventures",
    description:
      "Founders and new businesses building their digital foundations, launching services or developing a custom business platform.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your organisation, customers, teams, objectives and the challenges you want your digital solution to address.",
  },
  {
    number: "02",
    title: "Define",
    description:
      "We clarify the requirements, user journeys, features, integrations and practical scope for the project.",
  },
  {
    number: "03",
    title: "Develop",
    description:
      "We design and build the agreed solution, connecting the relevant workflows and testing the experience across devices.",
  },
  {
    number: "04",
    title: "Launch & evolve",
    description:
      "We prepare your solution for launch and identify opportunities for ongoing support, refinement and improvement.",
  },
];

export default function ProfessionalEnterprisePage() {
  return (
    <InnerPage
      eyebrow="PROFESSIONAL & ENTERPRISE TECHNOLOGY"
      title={
        <>
          Better digital foundations for the way your organisation works.
        </>
      }
      description="Corporate websites, custom business applications and connected systems that help professional organisations serve clients and manage their operations."
    >
      <div className="professional-enterprise-page">
        <section className="inner-section section-shell pe-intro">
          <div className="pe-intro-copy">
            <span className="section-kicker">
              TECHNOLOGY THAT WORKS BEHIND YOUR BUSINESS
            </span>
            <h2>
              Bring your digital presence, people and processes together.
            </h2>
            <p className="large-copy">
              A growing organisation needs more than a website. It needs
              practical ways to communicate with clients, organise information,
              coordinate teams and manage the work that happens every day.
            </p>
            <p>
              KEITIEM DIGITAL LABS combines website design, custom software
              development and business technology to help organisations build
              digital tools around their actual needs. We focus on solutions
              that are useful, understandable and capable of evolving with
              your business.
            </p>
          </div>

          <div className="pe-intro-points">
            <div>
              <CheckCircle2 aria-hidden="true" />
              <span>Present your organisation professionally online.</span>
            </div>
            <div>
              <CheckCircle2 aria-hidden="true" />
              <span>Organise client information and internal processes.</span>
            </div>
            <div>
              <CheckCircle2 aria-hidden="true" />
              <span>Connect systems and reduce repetitive administration.</span>
            </div>
          </div>
        </section>

        <section className="inner-band pe-solutions">
          <div className="section-shell">
            <div className="pe-section-heading">
              <span className="section-kicker">WHAT WE CAN BUILD</span>
              <h2>Digital solutions for the work behind your organisation.</h2>
              <p>
                Start with the most important business need and build the
                connected capabilities that make your organisation work better.
              </p>
            </div>

            <div className="pe-solution-grid">
              {solutions.map((solution) => (
                <article className="pe-solution-card" key={solution.number}>
                  <span className="pe-card-number">{solution.number}</span>
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <ul>
                    {solution.features.map((feature) => (
                      <li key={feature}>
                        <CheckCircle2 aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="inner-section section-shell pe-audience">
          <div className="pe-section-heading">
            <span className="section-kicker">WHO WE WORK WITH</span>
            <h2>Technology for different kinds of organisations.</h2>
            <p>
              The right digital solution depends on your organisation, the
              people you serve and the way your teams operate.
            </p>
          </div>

          <div className="pe-audience-grid">
            {audiences.map((audience) => (
              <article key={audience.title}>
                <span className="pe-audience-mark" aria-hidden="true">↗</span>
                <h3>{audience.title}</h3>
                <p>{audience.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="inner-band pe-process">
          <div className="section-shell">
            <div className="pe-section-heading">
              <span className="section-kicker">HOW WE WORK</span>
              <h2>A clear process from business need to working solution.</h2>
            </div>

            <div className="pe-process-grid">
              {steps.map((step) => (
                <article key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="inner-section section-shell pe-capabilities">
          <div className="pe-capabilities-copy">
            <span className="section-kicker">CONNECTED CAPABILITIES</span>
            <h2>One digital partner across your business needs.</h2>
            <p>
              Your organisation may need a stronger website today and a more
              connected business system tomorrow. We bring together{" "}
              <Link href="/web-design" className="text-link">
                web design
              </Link>
              ,{" "}
              <Link href="/saas-ecommerce" className="text-link">
                software and platform development
              </Link>
              {" "}and{" "}
              <Link href="/services" className="text-link">
                business technology services
              </Link>
              {" "}to help you build in practical stages.
            </p>
            <ul className="pe-capability-list">
              <li>
                <CheckCircle2 aria-hidden="true" />
                Solutions shaped around your requirements
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" />
                Clear scope and practical development stages
              </li>
              <li>
                <CheckCircle2 aria-hidden="true" />
                Room to improve as your organisation evolves
              </li>
            </ul>
          </div>

          <div className="pe-project-note">
            <span className="section-kicker">RELEVANT PROJECT EXPERIENCE</span>
            <div className="pe-project-image">
              <Image
                src="/images/nexus-documentation-preview.webp"
                alt="Nexus Documentation platform preview"
                width={1200}
                height={750}
                sizes="(max-width: 900px) 100vw, 42vw"
              />
            </div>
            <h3>Nexus Documentation</h3>
            <p>
              Explore a documentation-focused platform project that reflects
              our experience working with structured information and digital
              workflows.
            </p>
            <Link href="/work" className="text-link">
              Explore our work <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="pe-enquiry">
          <div className="section-shell pe-enquiry-inner">
            <span className="section-kicker">
              LET&apos;S DISCUSS YOUR ORGANISATION
            </span>
            <h2>What could work better in your business?</h2>
            <p>
              Tell us about your organisation, the processes you want to
              improve or the digital platform you have in mind. We can help
              you define a practical way forward.
            </p>

            <div className="pe-enquiry-actions">
              <Link
                href="/contact?service=Web%20Design&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20a%20corporate%20website%20for%20my%20organisation."
                className="button-primary"
              >
                Discuss a corporate website <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                href="/contact?service=CRM%20%26%20Lead%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20a%20CRM%20or%20client%20management%20solution."
                className="button-secondary"
              >
                Discuss CRM & client management <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                href="/contact?service=Business%20Automation%20%26%20Integrations&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20business%20automation%20or%20system%20integrations."
                className="pe-text-cta"
              >
                Explore workflow automation <ArrowUpRight aria-hidden="true" />
              </Link>
              <Link
                href="/contact?service=Digital%20Strategy%20%26%20Advisory&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20digital%20strategy%20for%20my%20organisation."
                className="pe-text-cta"
              >
                Discuss digital strategy <ArrowUpRight aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </InnerPage>
  );
}
