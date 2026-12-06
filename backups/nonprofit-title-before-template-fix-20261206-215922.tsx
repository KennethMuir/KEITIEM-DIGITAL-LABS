import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import InnerPage from "@/components/inner-page";

const enquiryMessage =
  "Hello KEITIEM DIGITAL LABS, we are a Christian non-profit church, ministry or group interested in your website initiative. Our organisation is [organisation name]. We confirm that we operate on a non-profit basis. Our mission is [describe our mission and the community we serve]. We need help with [describe the website, pages and features required]. Our intended audience is [describe who we serve]. We would appreciate discussing the project scope and the third-party domain, hosting and other provider costs we would need to cover.";

const enquiryUrl = `/contact?service=${encodeURIComponent(
  "Christian non-profit Website Initiative"
)}&message=${encodeURIComponent(enquiryMessage)}`;

const benefits = [
  {
    number: "01",
    title: "A professional first impression",
    description:
      "Present your church, ministry or group with a clear, credible online presence that helps visitors understand who you are, what you believe and how to connect.",
  },
  {
    number: "02",
    title: "Reach beyond your walls",
    description:
      "Make your mission, programmes and activities easier to discover and share with members, supporters, volunteers and the wider community.",
  },
  {
    number: "03",
    title: "A useful communication platform",
    description:
      "Give people a central place to find announcements, service information, events, contact details and other important updates.",
  },
];

const included = [
  "Project discovery and website planning",
  "Professional website design and development",
  "Responsive layouts for mobile, tablet and desktop",
  "Church, ministry and organisation profile pages",
  "Mission, vision, beliefs and leadership information",
  "Service times, programmes, events and announcements",
  "Contact and enquiry forms",
  "Prayer request forms where appropriate",
  "Media, gallery and resource sections where required",
  "Giving and donation information where appropriate",
];

const externalCosts = [
  "Domain name registration and renewals",
  "Website hosting and infrastructure",
  "Paid plugins, themes or integrations if required",
  "Business email or other email service subscriptions",
  "Payment gateway and transaction fees",
  "Any other third-party service selected for the project",
];

export const metadata: Metadata = {
  title: "Christian Non-Profit Website Initiative | KEITIEM DIGITAL LABS",
  description:
    "Discover KEITIEM DIGITAL LABS' special website design and development initiative for qualifying Christian churches, ministries and non-profit organisations in Kenya and worldwide.",
  alternates: {
    canonical: "/nonprofit",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Christian Non-Profit Website Initiative | KEITIEM DIGITAL LABS",
    description:
      "Professional website design and development for qualifying Christian churches, ministries and non-profit organisations.",
    url: "https://keitiemdigitallabs.com/nonprofit",
    siteName: "KEITIEM DIGITAL LABS",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Christian Non-Profit Website Initiative | KEITIEM DIGITAL LABS",
    description:
      "Professional website design and development for qualifying Christian non-profit organisations.",
  },
};
export default function NonprofitPage() {
  return (
    <InnerPage
      eyebrow="FAITH, COMMUNITY & DIGITAL ACCESS"
      title={
        <>
          A stronger online presence for those who <span className="gradient-text">serve.</span>
        </>
      }
      description="KEITIEM DIGITAL LABS is making professional website design and development accessible to qualifying Christian non-profit churches, ministries and groups through a special service initiative."
      hideCta
    >
      <div className="nonprofit-page">
        <section className="inner-section section-shell">
          <div className="nonprofit-intro-band">
            <div>
              <p className="nonprofit-section-label">THE INITIATIVE</p>
              <h2>Your mission matters. Your digital presence should reflect it.</h2>
              <p>
                Many Christian organisations do meaningful work in their
                communities but may not have the resources to invest in
                professional website design and development. We want to help
                bridge that gap.
              </p>
              <p>
                Through this initiative, KEITIEM DIGITAL LABS provides
                professional website planning, design and development without
                charging qualifying organisations our professional
                design and development fees.
              </p>
            </div>
            <div className="nonprofit-promise">
              <strong>What is free?</strong>
              <p>
                Our professional website design and development service for
                approved qualifying Christian non-profit organisations.
              </p>
            </div>
          </div>
        </section>

        <section className="inner-section section-shell">
          <div className="inner-section-heading">
            <p className="nonprofit-section-label">WHY WE ARE DOING THIS</p>
            <h2>Good work deserves to be seen, understood and supported.</h2>
            <p>
              A well-planned website can help an organisation communicate
              consistently, build trust and make it easier for people to
              participate in its work.
            </p>
          </div>
          <div className="nonprofit-benefit-grid">
            {benefits.map((benefit) => (
              <article className="nonprofit-benefit-card" key={benefit.number}>
                <span className="benefit-number">{benefit.number}</span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="inner-section section-shell">
          <div className="inner-section-heading">
            <p className="nonprofit-section-label">CLEAR SCOPE, CLEAR COSTS</p>
            <h2>What the initiative covers — and what it does not.</h2>
            <p>
              We want the arrangement to be transparent from the beginning.
              The professional work we provide is free for approved applicants.
              External services and provider charges remain the organisation&apos;s
              responsibility.
            </p>
          </div>

          <div className="nonprofit-included-layout">
            <div className="nonprofit-included-panel">
              <h3>Included in our service</h3>
              <ul>
                {included.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <p><strong>We’ve got you covered, no matter where you are in the world.</strong></p>
            </div>
            <div className="nonprofit-included-panel cost-panel">
              <h3>Costs your organisation covers</h3>
              <ul>
                {externalCosts.map((item) => <li key={item}>{item}</li>)}
              </ul>

              <div className="nonprofit-price-guide">
                <h4>What could it cost per year?</h4>
                <p>
                  A basic website can be surprisingly affordable to keep
                  online. Here are indicative provider prices in US dollars
                  to help your organisation plan its annual budget.
                </p>

<h4>Kenyan provider — Safaricom</h4>
                <ul>
                  <li>
                    <strong>.co.ke domain:</strong> approximately $8.92/year
                  </li>
                  <li>
                    <strong>.com domain:</strong> approximately $18.69/year
                  </li>
                  <li>
                    <strong>Bronze shared hosting:</strong> approximately
                    $11.54/year
                  </li>
                </ul>

                <h4>Other provider examples</h4>
                <ul>
                  <li>
                    <strong>Cloudflare:</strong> .com domain approximately
                    $11.17/year.
                  </li>
                  <li>
                    <strong>Namecheap:</strong> .com renewal approximately
                    $20.18/year.
                  </li>
                  <li>
                    <strong>Hostinger:</strong> Premium hosting renewal
                    approximately $10.99/month ($131.88/year).
                  </li>
                  <li>
                    <strong>Vercel Pro:</strong> $20/month ($240/year),
                    before applicable taxes or additional usage.
                  </li>
                </ul>
              </div>

              <p className="nonprofit-small-note">
                These are third-party charges and are not included in the
                free design and development service. We will discuss the
                proposed setup and expected provider costs with you before
                work begins. You only pay for the services your organisation
                actually needs.
              </p>

              <div className="nonprofit-cost-links">
                <a href="https://domains.safaricom.co.ke/index.php?rp=/domain/pricing" target="_blank" rel="noopener noreferrer">
                  Safaricom — domain pricing ↗
                </a>
                <a href="https://domains.safaricom.co.ke/sharedhosting.php" target="_blank" rel="noopener noreferrer">
                  Safaricom — hosting plans ↗
                </a>
                <a href="https://www.namecheap.com/domains/" target="_blank" rel="noopener noreferrer">
                  Namecheap — domain pricing ↗
                </a>
                <a href="https://pricing.registrar.cloudflare.com/" target="_blank" rel="noopener noreferrer">
                  Cloudflare — domain pricing ↗
                </a>
                <a href="https://www.hostinger.com/pricing" target="_blank" rel="noopener noreferrer">
                  Hostinger — hosting plans ↗
                </a>
                <a href="https://vercel.com/pricing" target="_blank" rel="noopener noreferrer">
                  Vercel — hosting plans ↗
                </a>
              </div>

              <p className="nonprofit-small-note">
                Hosting suitability depends on the organisation and project.
                Vercel&apos;s free Hobby plan is restricted to personal,
                non-commercial use. Organisations should review provider
                terms and choose an appropriate plan.
              </p>
            </div>
          </div>
        </section>

        <section className="inner-section section-shell">
          <div className="nonprofit-eligibility">
            <p className="nonprofit-section-label">WHO CAN APPLY?</p>
            <h2>For qualifying Christian non-profit organisations.</h2>
            <p>
              This initiative is intended for Christian non-profit churches,
              ministries and groups whose work is organised and operated on a
              non-profit basis. Applicants should be able to explain their
              mission, the community they serve and the website they need.
            </p>
            <p>
              It does not cover for-profit businesses, including churches or
              ministries operating as commercial businesses. Where an
              organisation has both ministry activities and commercial
              operations, eligibility and project scope will need to be
              clarified before acceptance.
            </p>
            <p>
              Each enquiry is reviewed individually. Submitting an enquiry
              does not automatically guarantee acceptance or a project slot.
            </p>
          </div>
        </section>

        <section className="inner-section section-shell">
          <div className="inner-section-heading">
            <p className="nonprofit-section-label">HOW TO GET STARTED</p>
            <h2>A simple, transparent process.</h2>
            <p>
              We begin with a conversation to understand your organisation and
              establish whether the initiative is a suitable fit.
            </p>
          </div>
          <div className="nonprofit-process">
            <article className="nonprofit-process-step">
              <span>STEP 01</span>
              <h3>Tell us about your work</h3>
              <p>Share your organisation, mission, community and current online presence.</p>
            </article>
            <article className="nonprofit-process-step">
              <span>STEP 02</span>
              <h3>Discuss your needs</h3>
              <p>We learn about your audience, content, pages and essential website features.</p>
            </article>
            <article className="nonprofit-process-step">
              <span>STEP 03</span>
              <h3>Confirm scope and costs</h3>
              <p>We review eligibility, project scope, expectations and external provider costs.</p>
            </article>
            <article className="nonprofit-process-step">
              <span>STEP 04</span>
              <h3>Plan the project</h3>
              <p>If accepted, we agree on the next steps and a practical project plan.</p>
            </article>
          </div>

          <div className="nonprofit-final-cta">
            <div>
              <p className="nonprofit-section-label">START A CONVERSATION</p>
              <h2>Let&apos;s talk about the work you do.</h2>
              <p>
                Tell us about your Christian non-profit organisation, its
                mission and the website you hope to build. We&apos;ll discuss
                whether the initiative is right for you.
              </p>
            </div>
            <Link href={enquiryUrl} className="button-primary">
              Enquire about the initiative <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </div>
    </InnerPage>
  );
}
