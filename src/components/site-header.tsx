"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";

const solutionLinks = [
  { label: "Web Design", href: "/web-design" },
  { label: "SaaS & E-Commerce", href: "/saas-ecommerce" },
  { label: "Digital Services", href: "/services" },
  { label: "Real Estate", href: "/real-estate" },
  { label: "Hospitality & Lifestyle", href: "/hospitality-lifestyle" },
  { label: "Retail & E-Commerce", href: "/retail-ecommerce" },
  { label: "Professional & Enterprise", href: "/professional-enterprise" },
];

const links = [
  { label: "Our Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Christian Non-Profit Initiative", href: "/nonprofit" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
    setSolutionsOpen(false);
  };

  const toggleSolutions = () => {
    setSolutionsOpen((open) => !open);
  };

  return (
    <header className="site-header">
      <div className="nav-container">
        <Link
          href="/"
          className="brand"
          aria-label="KEITIEM DIGITAL LABS home"
          onClick={closeMenu}
        >
          <Image
            src="/images/keitiem-digital-labs-logo.png"
            alt="KEITIEM DIGITAL LABS"
            width={72}
            height={72}
            priority
            className="brand-logo"
          />
        </Link>

        <nav
          id="primary-navigation"
          className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          aria-label="Main navigation"
        >
          <div className={`nav-dropdown ${solutionsOpen ? "nav-dropdown-open" : ""}`}>
            <button
              type="button"
              className="nav-dropdown-trigger"
              aria-expanded={solutionsOpen}
              aria-controls="solutions-menu"
              onClick={toggleSolutions}
            >
              Solutions
              <ChevronDown
                size={15}
                className={solutionsOpen ? "nav-chevron nav-chevron-open" : "nav-chevron"}
              />
            </button>

            <div
              id="solutions-menu"
              className="nav-dropdown-panel"
              aria-label="Solutions pages"
            >
              <div className="nav-dropdown-heading">
                <span>EXPLORE OUR SOLUTIONS</span>
                <p>Digital capabilities built around your business.</p>
              </div>

              <div className="nav-dropdown-links">
                {solutionLinks.map((link) => (
                  <Link key={link.href} href={link.href} onClick={closeMenu}>
                    {link.label}
                    <ArrowUpRight size={13} />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={closeMenu}>
              {link.label}
            </Link>
          ))}

          <Link
            href="/contact"
            className="mobile-contact"
            onClick={closeMenu}
          >
            Start a project <ArrowUpRight size={16} />
          </Link>
        </nav>

        <Link href="/contact" className="nav-cta">
          Start a project <ArrowUpRight size={16} />
        </Link>

        <button
          type="button"
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => {
            setMenuOpen((open) => !open);
            setSolutionsOpen(false);
          }}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </header>
  );
}