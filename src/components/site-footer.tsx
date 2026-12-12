import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const solutionLinks = [
  { label: "Web Design", href: "/web-design" },
  { label: "SaaS & E-Commerce", href: "/saas-ecommerce" },
  { label: "Digital Services", href: "/services" },
  { label: "Real Estate", href: "/real-estate" },
  { label: "Hospitality & Lifestyle", href: "/hospitality-lifestyle" },
  { label: "Retail & E-Commerce", href: "/retail-ecommerce" },
  { label: "Professional & Enterprise", href: "/professional-enterprise" },
];

const companyLinks = [
  { label: "About KEITIEM", href: "/about" },
  { label: "Our Work", href: "/work" },
  { label: "Contact", href: "/contact" },
  { label: "Pricing & Ownership Policy", href: "/pricing-policy" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer footer-revamp">
      <div className="section-shell">
        <div className="footer-revamp-main">
          <div className="footer-brand-column">
            <Link
              href="/"
              className="brand footer-brand"
              aria-label="KEITIEM DIGITAL LABS home"
            >
              <Image
                src="/images/keitiem-digital-labs-logo.png"
                alt="KEITIEM DIGITAL LABS"
                width={132}
                height={132}
                className="brand-logo footer-brand-logo"
              />
            </Link>

            <p className="footer-brand-description">
              Digital experiences. Smarter business.
            </p>

            <p className="footer-brand-detail">
              We build digital solutions that help businesses operate better,
              connect with customers and move forward.
            </p>

            <Link href="/contact" className="footer-start-link">
              Start a conversation <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="footer-navigation-column">
            <h2>Solutions</h2>
            <nav aria-label="Solutions">
              {solutionLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-navigation-column">
            <h2>Company</h2>
            <nav aria-label="Company">
              {companyLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="footer-navigation-column">
            <h2>Initiative</h2>
            <nav aria-label="Special initiatives">
              <Link href="/nonprofit">Christian Non-Profit Initiative</Link>
            </nav>
            <p className="footer-initiative-note">
              Professional websites for qualifying churches, ministries and
              Christian organisations.
            </p>
          </div>

          <div className="footer-navigation-column">
            <h2>Connect</h2>
            <nav aria-label="Connect with KEITIEM">
              <Link href="/books">Books</Link>
              <a
                href="https://www.linkedin.com/company/keitiem-digital-labs/posts/?viewAsMember=true"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.facebook.com/keitiemdigitallabs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook <ArrowUpRight size={13} />
              </a>
              <a
                href="https://www.instagram.com/keitiemdigitallabs"
                target="_blank"
                rel="noopener noreferrer"
              >
                Instagram <ArrowUpRight size={13} />
              </a>
              <a
                href="https://trafficpeak.io"
                target="_blank"
                rel="noopener noreferrer"
              >
                Boost Your Website Traffic with TrafficPeak <ArrowUpRight size={13} />
              </a>
              <Link
                href="/sales-championship/login"
                className="footer-employee-signup"
              >
                Sign In <ArrowUpRight size={14} />
              </Link>
            </nav>
          </div>
        </div>

        <div className="footer-bottom footer-revamp-bottom">
          <span>© 2026 KEITIEM DIGITAL LABS. ALL RIGHTS RESERVED.</span>
          <span>Created by KEITIEM Digital Labs</span>
          <span>
            MADE FOR WHAT&apos;S NEXT <span className="blue-period">✳</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
