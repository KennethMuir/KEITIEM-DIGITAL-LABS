import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import InnerPage from "@/components/inner-page";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "E-Commerce Website Design & Retail Solutions",
  description:
    "Build an online store or connected retail platform with KEITIEM DIGITAL LABS. E-commerce websites, payments, product catalogues, inventory, order management and automation.",
  alternates: { canonical: "/retail-ecommerce" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "E-Commerce Website Design & Retail Solutions",
    description:
      "Online stores, commerce platforms and connected retail systems designed to help businesses sell and operate more effectively.",
    url: "https://keitiemdigitallabs.com/retail-ecommerce",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "E-Commerce Website Design & Retail Solutions",
    description:
      "E-commerce websites, retail platforms and connected business systems.",
  },
};

const solutions = [
  {
    number: "01",
    title: "E-commerce websites & online stores",
    description:
      "Give customers a professional, convenient place to discover products, understand your offering and complete purchases.",
    features: [
      "Custom online storefront design",
      "Product catalogues and categories",
      "Product pages, images and descriptions",
      "Mobile-friendly shopping experiences",
    ],
  },
  {
    number: "02",
    title: "Payments, checkout & order management",
    description:
      "Create a clearer purchase journey and connect the tools your business needs to receive, track and fulfil orders.",
    features: [
      "Payment gateway integrations",
      "Shopping carts and checkout workflows",
      "Order confirmation and notifications",
      "Order tracking and administration",
    ],
  },
  {
    number: "03",
    title: "Inventory & retail management systems",
    description:
      "Improve visibility across products and operations with systems that support the way your retail business works.",
    features: [
      "Product and stock management",
      "Inventory visibility and updates",
      "Sales and order dashboards",
      "Business reporting and administration",
    ],
  },
  {
    number: "04",
    title: "Customer experience & automation",
    description:
      "Connect customer interactions and repetitive workflows so your team can spend less time on manual administration.",
    features: [
      "Customer accounts and enquiry management",
      "CRM and customer communication",
      "Marketing and follow-up integrations",
      "Automated business workflows",
    ],
  },
];

const audiences = [
  {
    title: "Fashion & apparel",
    description:
      "Clothing brands, boutiques, footwear, accessories and fashion retailers.",
  },
  {
    title: "Beauty & personal care",
    description:
      "Beauty brands, cosmetics, skincare, haircare and personal care retailers.",
  },
  {
    title: "Electronics & technology",
    description:
      "Electronics shops, technology retailers and specialist product stores.",
  },
  {
    title: "Home & lifestyle",
    description:
      "Furniture, homeware, décor, gifts and lifestyle product businesses.",
  },
];

const steps = [
  {
    number: "01",
    title: "Understand your business",
    description:
      "We learn about your products, customers, sales channels, operations and the problems you want to solve.",
  },
  {
    number: "02",
    title: "Plan the commerce experience",
    description:
      "We define the storefront, customer journey, payments, integrations and operational features your business needs.",
  },
  {
    number: "03",
    title: "Design & develop",
    description:
      "We build the platform, connect the important workflows and test the shopping and administration experiences.",
  },
  {
    number: "04",
    title: "Launch & improve",
    description:
      "We support the launch and identify opportunities to improve customer experience and business operations.",
  },
];

export default function RetailEcommercePage() {
  return (
    <InnerPage
      eyebrow="RETAIL & E-COMMERCE TECHNOLOGY"
      title={<>Turn product discovery into better digital commerce experiences.</>}
      description="E-commerce websites, online stores and connected retail systems that help businesses reach customers, manage sales and grow."
    >
      <section className="inner-section section-shell retail-intro">
        <div className="retail-intro-copy">
          <span className="section-kicker">COMMERCE BUILT AROUND YOUR BUSINESS</span>
          <h2>Make it easier to discover, buy and come back.</h2>
          <p className="large-copy">
            Customers expect convenient ways to explore products, make
            purchases and get support. Behind every good shopping experience,
            your business needs reliable tools to manage products, orders,
            payments and customers.
          </p>
          <p>
            KEITIEM DIGITAL LABS builds digital commerce experiences that
            connect the customer journey with the systems that help your
            business operate. Whether you are launching your first online
            store or improving an existing retail operation, we can help
            identify the right solution.
          </p>
        </div>

        <div className="retail-intro-points">
          <div><CheckCircle2 aria-hidden="true" /><span>Showcase your products through a professional online experience.</span></div>
          <div><CheckCircle2 aria-hidden="true" /><span>Make purchasing, payment and order enquiries more convenient.</span></div>
          <div><CheckCircle2 aria-hidden="true" /><span>Connect the systems behind your daily retail operations.</span></div>
        </div>
      </section>

      <section className="inner-band retail-solutions">
        <div className="section-shell">
          <div className="retail-section-heading">
            <span className="section-kicker">WHAT WE CAN BUILD</span>
            <h2>Everything your digital commerce experience needs.</h2>
            <p>Start with the shopping experience and connect the operational tools that support your business as it grows.</p>
          </div>

          <div className="retail-solution-grid">
            {solutions.map((solution) => (
              <article className="retail-solution-card" key={solution.number}>
                <span className="retail-card-number">{solution.number}</span>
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

      <section className="inner-section section-shell retail-audience">
        <div className="retail-section-heading">
          <span className="section-kicker">WHO WE WORK WITH</span>
          <h2>Digital commerce for different kinds of retail.</h2>
          <p>Every product business has different customers, sales processes and operational needs. Your platform should reflect how your business actually works.</p>
        </div>

        <div className="retail-audience-grid">
          {audiences.map((business) => (
            <article key={business.title}>
              <span className="retail-audience-mark" aria-hidden="true">↗</span>
              <h3>{business.title}</h3>
              <p>{business.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="inner-band retail-process">
        <div className="section-shell">
          <div className="retail-section-heading">
            <span className="section-kicker">HOW WE WORK</span>
            <h2>From your retail goals to a working platform.</h2>
          </div>
          <div className="retail-process-grid">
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

      <section className="inner-section section-shell retail-capabilities">
        <div>
          <span className="section-kicker">CONNECTED CAPABILITIES</span>
          <h2>Build beyond the storefront.</h2>
          <p>
            Your commerce platform can become part of a larger business
            ecosystem. We can bring together{" "}
            <Link href="/web-design" className="text-link">web design</Link>,{" "}
            <Link href="/saas-ecommerce" className="text-link">software and e-commerce development</Link>,
            and <Link href="/services" className="text-link">business technology services</Link>
            {" "}to support your next stage of growth.
          </p>
        </div>

        <div className="retail-portfolio-note">
          <span className="section-kicker">RELEVANT PROJECT EXPERIENCE</span>
          <h3>ClickNShop</h3>
          <p>Explore an e-commerce storefront project designed around product discovery and the online shopping experience.</p>
          <Link href="/work" className="text-link">
            Explore our work <ArrowUpRight aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="retail-enquiry">
        <div className="section-shell retail-enquiry-inner">
          <span className="section-kicker">LET&apos;S BUILD YOUR COMMERCE EXPERIENCE</span>
          <h2>Ready to take your retail business further?</h2>
          <p>
            Tell us what you sell, how you currently serve customers and what
            you want to improve. We can help you plan a practical e-commerce
            or retail technology solution.
          </p>

          <div className="retail-enquiry-actions">
            <Link
              href="/contact?service=E-commerce%20Development&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20an%20e-commerce%20website%20for%20my%20retail%20business."
              className="button-primary"
            >
              Discuss an online store <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              href="/contact?service=SaaS%20%2F%20E-Commerce&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20a%20custom%20retail%20or%20commerce%20platform."
              className="button-secondary"
            >
              Discuss a custom commerce platform <ArrowUpRight aria-hidden="true" />
            </Link>
            <Link
              href="/contact?service=Business%20Automation%20%26%20Integrations&message=Hello%20KEITIEM%20DIGITAL%20LABS%2C%20I%20would%20like%20to%20discuss%20retail%20automation%20or%20system%20integrations."
              className="retail-text-cta"
            >
              Explore retail automation <ArrowUpRight aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </InnerPage>
  );
}
