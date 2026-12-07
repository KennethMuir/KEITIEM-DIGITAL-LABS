import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="section-shell">
        <div className="footer-main">
          <Link href="/" className="brand footer-brand">
            <Image
              src="/images/keitiem-digital-labs-logo.png"
              alt="KEITIEM DIGITAL LABS"
              width={132}
              height={132}
              className="brand-logo footer-brand-logo"
            />
          </Link>
          <p>Digital experiences.<br />Smarter business.</p>
          <div className="footer-links">
            <Link href="/web-design">Web Design</Link>
            <Link href="/saas-ecommerce">SaaS / E-Commerce</Link>
            <Link href="/services">Services</Link>
            <Link href="/nonprofit">Non-Profit Initiative</Link>
            <Link href="/work">Our Work</Link>
            <Link href="/contact">Contact</Link>
            <a href="https://trafficpeak.io">Boost Your Website Traffic with TrafficPeak</a>
            <a
              href="https://www.linkedin.com/company/keitiem-digital-labs/posts/?viewAsMember=true"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KEITIEM DIGITAL LABS on LinkedIn"
            >
              LinkedIn
            </a>
            <a
              href="https://www.facebook.com/keitiemdigitallabs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KEITIEM DIGITAL LABS on Facebook"
            >
              Facebook
            </a>
            <a
              href="https://www.instagram.com/keitiemdigitallabs"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="KEITIEM DIGITAL LABS on Instagram"
            >
              Instagram
            </a>
          </div>
          <Link href="/contact" className="footer-contact">
            Start a conversation <ArrowUpRight size={16} />
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© 2026 KEITIEM DIGITAL LABS. ALL RIGHTS RESERVED.</span>
          <span>Created by KEITIEM Digital Labs</span>
          <span>MADE FOR WHAT&apos;S NEXT <span className="blue-period">✳</span></span>
        </div>
      </div>
    </footer>
  );
}
