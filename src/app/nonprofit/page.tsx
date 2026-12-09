import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  Check,
  Globe2,
  HeartHandshake,
  MonitorSmartphone,
  ShieldCheck,
} from "lucide-react";
import InnerPage from "@/components/inner-page";

const enquiryMessage =
  "Hello KEITIEM DIGITAL LABS, we are a Christian non-profit church, ministry or group interested in your website initiative. Our organisation is [organisation name]. We confirm that we operate on a non-profit basis. Our mission is [describe our mission and the community we serve]. We need help with [describe the website, pages and features required]. Our intended audience is [describe who we serve]. We would appreciate discussing the project scope and the third-party domain, hosting and other provider costs we would need to cover.";

const enquiryUrl = `/contact?service=${encodeURIComponent(
  "Christian non-profit Website Initiative"
)}&message=${encodeURIComponent(enquiryMessage)}`;

const benefits = [
  {
    number: "01",
    title: "Be clearly understood",
    description:
      "Give visitors a clear picture of your organisation, beliefs, mission, leadership and the work taking place in your community.",
  },
  {
    number: "02",
    title: "Stay connected",
    description:
      "Bring service information, programmes, events, announcements and useful resources together in one accessible place.",
  },
  {
    number: "03",
    title: "Extend your reach",
    description:
      "Make it easier for members, volunteers, supporters and new visitors to discover your work and find ways to get involved.",
  },
];

const included = [
  "Project discovery and website planning",
  "Professional website design and development",
  "Responsive layouts for mobile, tablet and desktop",
  "Organisation, church or ministry profile",
  "Mission, vision, beliefs and leadership information",
  "Service times, programmes and event information",
  "Contact and enquiry forms",
  "Prayer request forms where appropriate",
  "Media, gallery and resource sections where required",
  "Giving and donation information where appropriate",
];

const externalCosts = [
  "Domain name registration and renewals",
  "Website hosting and infrastructure",
  "Business email or email service subscriptions",
  "Paid plugins, themes or integrations, if needed",
  "Payment gateway and transaction fees",
  "Other third-party services agreed for the project",
];

const providers = [
  {
    name: "Safaricom",
    description: "Domain registration and shared hosting.",
    href: "https://domains.safaricom.co.ke/",
  },
  {
    name: "Namecheap",
    description: "Domain registration and renewals.",
    href: "https://www.namecheap.com/domains/",
  },
  {
    name: "Cloudflare",
    description: "Domain registration and related services.",
    href: "https://www.cloudflare.com/products/registrar/",
  },
  {
    name: "Hostinger",
    description: "Website hosting plans.",
    href: "https://www.hostinger.com/pricing",
  },
  {
    name: "Vercel",
    description: "Hosting and deployment options.",
    href: "https://vercel.com/pricing",
  },
];

const process = [
  {
    number: "01",
    title: "Introduce your organisation",
    description:
      "Tell us who you are, what you do, the community you serve and why you need a website.",
  },
  {
    number: "02",
    title: "Explore the requirements",
    description:
      "We discuss your audience, content, pages, functionality and the goals of your website.",
  },
  {
    number: "03",
    title: "Review the proposal",
    description:
      "We assess eligibility and agree on the project scope, responsibilities and external costs.",
  },
  {
    number: "04",
    title: "Plan the work",
    description:
      "If accepted, we establish the project plan, required materials and practical next steps.",
  },
];

export const metadata: Metadata = {
  title: "Christian Church & Non-Profit Website Initiative",
  description:
    "Professional website design and development for qualifying Christian churches, ministries and non-profit organisations in Kenya and worldwide.",
  alternates: {
    canonical: "/nonprofit",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Christian Church & Non-Profit Website Initiative",
    description:
      "A special website design and development initiative for qualifying Christian non-profit organisations.",
    url: "https://keitiemdigitallabs.com/nonprofit",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Church & Non-Profit Website Initiative",
    description:
      "Professional website design and development for qualifying Christian non-profit organisations.",
  },
};

export default function NonprofitPage() {
  return (
    <InnerPage
      eyebrow="FAITH · COMMUNITY · DIGITAL ACCESS"
      title={
        <>
          A digital home for work that <span className="gradient-text">matters.</span>
        </>
      }
      description="We want to help qualifying Christian churches, ministries and non-profit groups communicate their mission and connect with the people they serve."
      hideCta
    >
      <div className="nonprofit-v2">
        <section className="nonprofit-v2-opening section-shell">
          <div className="nonprofit-v2-opening-copy">
            <p className="nonprofit-v2-kicker">THE INITIATIVE</p>
            <h2>
              Your mission reaches people. Your website should help it reach
              further.
            </h2>
            <p>
              Across communities, Christian organisations are doing important
              work: serving people, building relationships, sharing the Gospel
              and supporting those in need. Yet many do not have the resources
              to establish a professional digital presence.
            </p>
            <p>
              This initiative is our way of helping bridge that gap. For
              approved qualifying organisations, KEITIEM DIGITAL LABS waives
              its professional website design and development fees.
            </p>
            <Link href={enquiryUrl} className="nonprofit-v2-link">
              Tell us about your organisation <ArrowUpRight size={17} />
            </Link>
          </div>

          <aside className="nonprofit-v2-offer">
            <div className="nonprofit-v2-offer-icon">
              <HeartHandshake size={25} />
            </div>
            <p className="nonprofit-v2-offer-label">OUR COMMITMENT</p>
            <h3>Professional work. No design or development fee.</h3>
            <p>
              Approved qualifying organisations receive our professional
              website planning, design and development service without our
              usual professional fees.
            </p>
            <div className="nonprofit-v2-offer-divider" />
            <p className="nonprofit-v2-offer-foot">
              External provider charges remain the organisation&apos;s
              responsibility.
            </p>
          </aside>
        </section>

        <section className="nonprofit-v2-purpose">
          <div className="section-shell nonprofit-v2-purpose-inner">
            <div>
              <p className="nonprofit-v2-kicker">WHY THIS MATTERS</p>
              <h2>
                Good work deserves to be seen, understood and supported.
              </h2>
            </div>
            <p>
              A thoughtful website is more than an online brochure. It can
              become a reliable point of reference for your community: a place
              to learn about your work, find information, follow activities
              and take the next step.
            </p>
          </div>
        </section>

        <section className="inner-section section-shell nonprofit-v2-section">
          <div className="nonprofit-v2-heading">
            <p className="nonprofit-v2-kicker">WHAT A WEBSITE CAN DO</p>
            <h2>Make it easier for people to connect with your mission.</h2>
            <p>
              We approach each project around the organisation&apos;s purpose,
              audience and practical communication needs.
            </p>
          </div>

          <div className="nonprofit-v2-benefits">
            {benefits.map((benefit) => (
              <article className="nonprofit-v2-benefit" key={benefit.number}>
                <span>{benefit.number}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="nonprofit-v2-scope">
          <div className="section-shell nonprofit-v2-scope-inner">
            <div className="nonprofit-v2-heading">
              <p className="nonprofit-v2-kicker">THE PROJECT SCOPE</p>
              <h2>A professional foundation, shaped around your work.</h2>
              <p>
                The final website is planned with each approved organisation.
                The items below are possible project components, not a promise
                that every feature will be included in every project.
              </p>
            </div>

            <div className="nonprofit-v2-scope-grid">
              <div className="nonprofit-v2-scope-card nonprofit-v2-included">
                <div className="nonprofit-v2-card-heading">
                  <div className="nonprofit-v2-card-icon">
                    <MonitorSmartphone size={22} />
                  </div>
                  <div>
                    <span>PROVIDED BY KEITIEM</span>
                    <h3>Our professional service</h3>
                  </div>
                </div>
                <ul>
                  {included.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="nonprofit-v2-scope-card nonprofit-v2-costs">
                <div className="nonprofit-v2-card-heading">
                  <div className="nonprofit-v2-card-icon">
                    <Globe2 size={22} />
                  </div>
                  <div>
                    <span>PAID BY THE ORGANISATION</span>
                    <h3>External provider costs</h3>
                  </div>
                </div>
                <p>
                  These charges are separate from our professional fees and
                  depend on the providers, plans and features selected.
                </p>
                <ul>
                  {externalCosts.map((item) => (
                    <li key={item}>
                      <Check size={16} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="nonprofit-v2-cost-note">
                  <ShieldCheck size={19} />
                  <p>
                    We will discuss the proposed setup and expected provider
                    costs with you before work begins. You are not expected to
                    purchase every service listed.
                  </p>
                </div>
              </div>
            </div>

            <div className="nonprofit-v2-provider-area">
              <div>
                <p className="nonprofit-v2-kicker">PLANNING YOUR BUDGET</p>
                <h3>Compare providers before choosing a plan.</h3>
                <p>
                  Provider prices, renewal rates, taxes and plan limits can
                  change. Review current terms directly with the provider.
                  We can discuss suitable options based on your project needs.
                </p>
              </div>
              <div className="nonprofit-v2-provider-links">
                {providers.map((provider) => (
                  <a
                    href={provider.href}
                    key={provider.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>
                      <strong>{provider.name}</strong>
                      <small>{provider.description}</small>
                    </span>
                    <ArrowUpRight size={17} />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="inner-section section-shell nonprofit-v2-section">
          <div className="nonprofit-v2-eligibility">
            <div className="nonprofit-v2-eligibility-mark">
              <HeartHandshake size={25} />
            </div>
            <div>
              <p className="nonprofit-v2-kicker">WHO THE INITIATIVE IS FOR</p>
              <h2>Created for qualifying Christian non-profit organisations.</h2>
              <p>
                The initiative is intended for Christian churches, ministries
                and groups that are organised and operated on a non-profit
                basis. Applicants should be able to explain their mission,
                the community they serve and the website they need.
              </p>
              <p>
                It does not cover for-profit businesses, including commercial
                operations run alongside ministry activities. Where an
                organisation has both ministry and commercial activities,
                eligibility and project scope must be clarified before
                acceptance.
              </p>
              <p>
                Every enquiry is reviewed individually. Applying does not
                guarantee acceptance, approval or an available project slot.
              </p>
            </div>
          </div>
        </section>

        <section className="nonprofit-v2-process-section">
          <div className="section-shell nonprofit-v2-process-inner">
            <div className="nonprofit-v2-heading">
              <p className="nonprofit-v2-kicker">FROM ENQUIRY TO PROJECT</p>
              <h2>A clear process, from the first conversation.</h2>
              <p>
                We want expectations, responsibilities and costs to be
                understood before any work begins.
              </p>
            </div>
            <div className="nonprofit-v2-process">
              {process.map((step) => (
                <article className="nonprofit-v2-step" key={step.number}>
                  <span>{step.number}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-shell nonprofit-v2-final">
          <div className="nonprofit-v2-final-copy">
            <p className="nonprofit-v2-kicker">LET&apos;S START A CONVERSATION</p>
            <h2>Tell us about the work you do.</h2>
            <p>
              Share your organisation&apos;s mission, the people you serve and
              what you hope your website will make possible. We would be glad
              to learn more and explore whether the initiative is a suitable fit.
            </p>
          </div>
          <Link href={enquiryUrl} className="button-primary">
            Enquire about the initiative <ArrowUpRight size={17} />
          </Link>
        </section>
      </div>
    </InnerPage>
  );
}
