import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hospitality Website Design & Booking Solutions",
  description:
    "Digital solutions for hotels, restaurants, spas and lifestyle businesses. Build a stronger online presence, generate enquiries, manage bookings and improve customer experiences.",
  alternates: {
    canonical: "/hospitality-lifestyle",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Hospitality Website Design & Booking Solutions",
    description:
      "Websites, booking experiences, customer management and digital systems for hospitality and lifestyle businesses.",
    url: "https://keitiemdigitallabs.com/hospitality-lifestyle",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Hospitality Website Design & Booking Solutions",
    description:
      "Digital experiences and business systems for hospitality and lifestyle brands.",
  },
};

const solutions = [
  {
    number: "01",
    title: "Hospitality & accommodation websites",
    description:
      "Present your property, rooms, facilities and experiences through a polished website designed to turn visitor interest into direct enquiries.",
    features: [
      "Property, room and facility showcases",
      "Photo galleries and experience pages",
      "Enquiry and reservation request forms",
      "Location, contact and visitor information",
    ],
  },
  {
    number: "02",
    title: "Restaurant & food business platforms",
    description:
      "Make it easier for customers to discover your menu, understand your offering, make enquiries and connect with your team.",
    features: [
      "Digital menus and service information",
      "Table and event enquiry workflows",
      "Online ordering and payment integrations",
      "Promotions and customer communication",
    ],
  },
  {
    number: "03",
    title: "Spa, salon & wellness experiences",
    description:
      "Showcase treatments, services, packages and expertise while giving customers a clearer path to booking and getting in touch.",
    features: [
      "Treatment and service catalogues",
      "Appointment request experiences",
      "Packages, memberships and gift options",
      "Customer enquiry and follow-up workflows",
    ],
  },
  {
    number: "04",
    title: "Business systems & automation",
    description:
      "Connect the digital touchpoints behind your customer experience and reduce repetitive administrative work.",
    features: [
      "Customer and enquiry management",
      "Booking and notification workflows",
      "Staff and operational dashboards",
      "Third-party tools and payment integrations",
    ],
  },
];

const audiences = [
  {
    title: "Hotels & accommodation",
    description:
      "Hotels, boutique stays, serviced apartments, lodges and guest houses.",
  },
  {
    title: "Restaurants & food businesses",
    description:
      "Restaurants, cafés, catering businesses and food service brands.",
  },
  {
    title: "Spas, salons & wellness",
    description:
      "Spas, beauty studios, salons, wellness centres and fitness businesses.",
  },
  {
    title: "Lifestyle & experiences",
    description:
      "Tourism, events, leisure, personal services and experience-led brands.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand the experience",
    description:
      "We learn about your customers, services, current processes and the outcomes your business wants to achieve.",
  },
  {
    number: "02",
    title: "Plan the right solution",
    description:
      "We define the website, customer journey, integrations and operational features that make sense for your needs.",
  },
  {
    number: "03",
    title: "Design & develop",
    description:
      "We build the experience, connect the required tools and test the important customer and business workflows.",
  },
  {
    number: "04",
    title: "Launch & improve",
    description:
      "We help you launch, understand how the solution performs and plan ongoing improvements and support.",
  },
];

export default function HospitalityLifestylePage() {
  return (
    <InnerPage
      eyebrow="HOSPITALITY & LIFESTYLE TECHNOLOGY"
      title={
        <>
          Better digital experiences for businesses built around people.
        </>
      }
      description="Websites, booking experiences and connected business systems for hospitality, wellness and lifestyle brands."
    >
      <section className="inner-section section-shell hospitality-intro">
        <div className="hospitality-intro-copy">
          <span className="section-kicker">CUSTOMER EXPERIENCE MEETS TECHNOLOGY</span>
          <h2>Make every digital interaction count.</h2>
          <p className="large-copy">
            Your customers want to discover what you offer, understand the
            experience and take the next step without friction. Your team needs
            tools that make daily operations easier to manage.
          </p>
          <p>
            KEITIEM DIGITAL LABS helps hospitality and lifestyle businesses
            create professional digital experiences and practical systems that
            connect customer enquiries, bookings, services and business
            operations.
          </p>
        </div>

        <div className="hospitality-intro-points">
          <div>
            <CheckCircle2 aria-hidden="true" />
            <span>Make your services and experiences easier to discover.</span>
          </div>
          <div>
            <CheckCircle2 aria-hidden="true" />
            <span>Give customers clearer ways to enquire and book.</span>
          </div>
          <div>
            <CheckCircle2 aria-hidden="true" />
            <span>Connect the workflows that support your team.</span>
          </div>
        </div>
      </section>

      <section className="inner-band hospitality-solutions">
        <div className="section-shell">
          <div className="hospitality-section-heading">
            <span className="section-kicker">WHAT WE CAN BUILD</span>
            <h2>Digital tools for the whole customer journey.</h2>
            <p>
              Start with the experience your customers need and build the
              supporting technology around your business.
            </p>
          </div>

          <div className="hospitality-solution-grid">
            {solutions.map((solution) => (
              <article className="hospitality-solution-card" key={solution.number}>
                <span className="hospitality-card-number">{solution.number}</span>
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

      <section className="inner-section section-shell hospitality-audience">
        <div className="hospitality-section-heading">
          <span className="section-kicker">WHO WE WORK WITH</span>
          <h2>Technology for experience-led businesses.</h2>
          <p>
            Whether customers visit your location, book a service or discover
            your brand online, your digital presence should support the quality
            of the experience you deliver.
          </p>
        </div>

        <div className="hospitality-audience-grid">
          {audiences.map((business) => (
            <article key={business.title}>
              <span className="hospitality-audience-mark" aria-hidden="true">
                ↗
              </span>
              <h3>{business.title}</h3>
              <p>{business.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-band hospitality-process">
        <div className="section-shell">
          <div className="hospitality-section-heading">
            <span className="section-kicker">HOW WE WORK</span>
            <h2>From business needs to a working solution.</h2>
          </div>

          <div className="hospitality-process-grid">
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

      <section className="inner-section section-shell hospitality-capabilities">
        <div>
          <span className="section-kicker">CONNECTED CAPABILITIES</span>
          <h2>More than a website.</h2>
          <p>
            Your digital presence can grow with your business. We can bring
            together <Link href="/web-design" className="text-link">web design</Link>,
            <Link href="/saas-ecommerce" className="text-link"> software and e-commerce development</Link>,
            and <Link href="/services" className="text-link">business technology services</Link>
            to create a connected solution.
          </p>
        </div>

        <div className="hospitality-portfolio-note">
          <span className="section-kicker">RELEVANT PROJECT EXPERIENCE</span>
          <h3>Nairobi Westlands Spa</h3>
          <p>
            Explore an existing website project for a wellness business,
            presenting its services and customer experience.
          </p>
          <a
            href="https://nairobi-westlandsspa.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            View project <ArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section className="hospitality-enquiry">
        <div className="section-shell hospitality-enquiry-inner">
          <span className="section-kicker">LET&apos;S BUILD A BETTER EXPERIENCE</span>
          <h2>
            Ready to move your hospitality or lifestyle business forward?
          </h2>
          <p>
            Tell us what your business does, what your customers need and
            where you want to improve. We can help you identify a practical
            digital solution.
          </p>

          <div className="hospitality-enquiry-actions">
            <Link
              href="/contact?service=Web%20Design&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20a%20website%20for%20my%20hospitality%20or%20lifestyle%20business.%20Our%20business%20is%20%5Bdescribe%20your%20business%5D%20and%20our%20main%20goal%20is%20%5Bdescribe%20your%20goal%5D."
              className="button-primary"
            >
              Discuss a website <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              href="/contact?service=CRM%20%26%20Lead%20Management&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20booking%2C%20customer%20enquiry%20or%20CRM%20solutions%20for%20my%20hospitality%20or%20lifestyle%20business.%20Our%20current%20process%20is%20%5Bdescribe%20it%5D%20and%20we%20want%20to%20improve%20%5Bdescribe%20the%20workflow%5D."
              className="button-secondary"
            >
              Discuss bookings & customer management
              <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              href="/contact?service=Business%20Automation%20%26%20Integrations&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20business%20automation%20or%20integrations%20for%20my%20hospitality%20or%20lifestyle%20business.%20The%20process%20we%20want%20to%20improve%20is%20%5Bdescribe%20it%5D."
              className="hospitality-text-cta"
            >
              Explore business automation <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
