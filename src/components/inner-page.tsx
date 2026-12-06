import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

type InnerPageProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
  heroVisual?: ReactNode;
  hideHero?: boolean;
  hideCta?: boolean;
};

export default function InnerPage({
  eyebrow,
  title,
  description,
  children,
  heroVisual,
  hideHero = false,
  hideCta = false,
}: InnerPageProps) {
  return (
    <>
      <SiteHeader />
      <main className="inner-page">
        {!hideHero && (
        <section className="inner-hero section-shell">
          {heroVisual ? (
            <div className="inner-hero-layout">
              <div className="inner-hero-copy">
                <div className="eyebrow">
                  <span className="status-dot" /> {eyebrow}
                </div>
                <h1>{title}</h1>
                <p>{description}</p>
              </div>
              <div className="inner-hero-visual">{heroVisual}</div>
            </div>
          ) : (
            <>
              <div className="eyebrow">
                <span className="status-dot" /> {eyebrow}
              </div>
              <h1>{title}</h1>
              <p>{description}</p>
            </>
          )}
        </section>
        )}
        {children}
        {!hideCta && (
        <section className="inner-cta section-shell">
          <div>
            <span className="eyebrow">HAVE SOMETHING IN MIND?</span>
            <h2>Let&apos;s make it <span className="gradient-text">happen.</span></h2>
            <p>Tell us about your goals. We&apos;ll help you find the right digital solution.</p>
          </div>
          <Link href="/contact" className="button-primary">
            Start a project <ArrowUpRight size={17} />
          </Link>
        </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}

