import type { Metadata } from "next";
import type { ReactNode } from "react";
import { readFileSync } from "node:fs";
import path from "node:path";
import InnerPage from "@/components/inner-page";

export const metadata: Metadata = {
  title: "Pricing, Ownership & Licensing Policy",
  description:
    "Review indicative KEITIEM DIGITAL LABS service rates, website ownership options, licensing arrangements, maintenance terms and customer commercial policies.",
  alternates: { canonical: "/pricing-policy" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Pricing, Ownership & Licensing Policy",
    description:
      "Customer-facing indicative service rates and website ownership and licensing policy for KEITIEM DIGITAL LABS.",
    url: "https://keitiemdigitallabs.com/pricing-policy",
    siteName: "KEITIEM DIGITAL LABS",
    type: "article",
  },
};

function splitPolicyTableRow(line: string) {
  const trimmed = line.trim();

  const supportMatch = trimmed.match(
    /^(Essential Care|Business Care|Advanced Care|Enterprise Support)\s+(Within\s+.+|As agreed\s+.+)$/i
  );

  if (supportMatch) {
    return [supportMatch[1], supportMatch[2]];
  }

  const parts = trimmed
    .split(/\t+| {2,}/)
    .map((part) => part.trim())
    .filter(Boolean);

  if (parts.length < 2) return null;

  return parts;
}

function PolicyDocument({ policy }: { policy: string }) {
  const lines = policy.replace(/^\uFEFF/, "").split(/\r?\n/);
  const metadata = lines.slice(2, 9);
  const body = lines.slice(9);
  const blocks: ReactNode[] = [];

  for (let i = 0; i < body.length; i++) {
    const raw = body[i];
    const line = raw.trim();

    if (!line || /^_{5,}$/.test(line)) continue;

    if (/^PART\s+[IVX]+\s+—/i.test(line)) {
      blocks.push(
        <h2 className="policy-part" key={`part-${i}`}>{line}</h2>
      );
      continue;
    }

    if (/^IMPORTANT (DISCLAIMER|CUSTOMER INFORMATION)/i.test(line)) {
      blocks.push(
        <div className="policy-warning" key={`warning-${i}`}>
          <span className="policy-warning-label">PLEASE READ</span>
          <h2>{line}</h2>
        </div>
      );
      continue;
    }

    if (/^CLIENT ACKNOWLEDGEMENT$/i.test(line)) {
      blocks.push(
        <h2 className="policy-part policy-acknowledgement" key={`ack-${i}`}>
          {line}
        </h2>
      );
      continue;
    }

    if (/^END OF DOCUMENT$/i.test(line)) {
      blocks.push(
        <div className="policy-end" key={`end-${i}`}>{line}</div>
      );
      continue;
    }

    if (/^•\s*/.test(line)) {
      const items: string[] = [];
      while (i < body.length && /^\s*•\s*/.test(body[i])) {
        items.push(body[i].trim().replace(/^•\s*/, ""));
        i++;
      }
      i--;

      blocks.push(
        <ul className="policy-list" key={`list-${i}`}>
          {items.map((item, index) => <li key={index}>{item}</li>)}
        </ul>
      );
      continue;
    }

    const tableRow = splitPolicyTableRow(raw);
    if (tableRow) {
      const rows = [tableRow];

      while (i + 1 < body.length) {
        const next = splitPolicyTableRow(body[i + 1]);
        if (!next) break;
        rows.push(next);
        i++;
      }

      blocks.push(
        <div className="policy-table-wrap" key={`table-${i}`}>
          <table className="policy-table">
            <thead>
              <tr>
                {rows[0].map((cell, cellIndex) => (
                  <th key={cellIndex} scope="col">{cell}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.slice(1).map((row, rowIndex) => (
                <tr key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <td key={cellIndex}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    const nextLine = body[i + 1]?.trim() ?? "";
    const isNumberedHeading =
      /^\d{1,2}\.\s+\S/.test(line) &&
      !/^\d{1,2}\.\s+\S/.test(nextLine) &&
      !/^•/.test(nextLine);

    if (isNumberedHeading) {
      blocks.push(
        <h3 className="policy-section-heading" key={`heading-${i}`}>
          {line}
        </h3>
      );
      continue;
    }

    const subheadings = [
      "Standard deliverables may include",
      "Separately quoted work",
      "Potential deliverables",
      "Potential services",
      "Important limitations",
      "Licence termination",
      "Conditions",
      "Early termination",
      "Essential Care",
      "Business Care",
      "Advanced Care",
      "Enterprise Support",
    ];

    if (subheadings.some((heading) => heading.toLowerCase() === line.toLowerCase())) {
      blocks.push(
        <h4 className="policy-subheading" key={`sub-${i}`}>{line}</h4>
      );
      continue;
    }

    blocks.push(<p className="policy-paragraph" key={`p-${i}`}>{line}</p>);
  }

  return (
    <div className="policy-document">
      <header className="policy-document-header">
        <div className="policy-brand-line">
          <span className="policy-brand-mark">K</span>
          <span>KEITIEM DIGITAL LABS</span>
        </div>
        <span className="policy-document-type">COMMERCIAL POLICY · 2026</span>
        <h1>{lines[1]}</h1>
        <p className="policy-document-intro">
          Commercial pricing, service rates and website ownership framework
        </p>
        <div className="policy-metadata">
          {metadata.map((item, index) => {
            const separator = item.indexOf(":");
            return (
              <div className="policy-meta-item" key={index}>
                <span>{separator >= 0 ? item.slice(0, separator) : item}</span>
                <strong>{separator >= 0 ? item.slice(separator + 1).trim() : ""}</strong>
              </div>
            );
          })}
        </div>
      </header>

      <div className="policy-document-body">{blocks}</div>

      <footer className="policy-document-footer">
        <span>KEITIEM DIGITAL LABS</span>
        <span>Digital experiences. Smarter business.</span>
      </footer>
    </div>
  );
}

export default function PricingPolicyPage() {
  const policyPath = path.join(
    process.cwd(),
    "src",
    "app",
    "pricing-policy",
    "customer-policy-content.txt"
  );
  const policy = readFileSync(policyPath, "utf8");

  return (
    <InnerPage
      eyebrow="COMMERCIAL INFORMATION"
      title="Pricing, ownership & licensing policy."
      description="A clear guide to our commercial rates, service arrangements and website ownership options."
      hideHero
      hideCta
    >
      <section className="policy-page-section">
        <div className="policy-page-heading">
          <span className="policy-kicker">KEITIEM DIGITAL LABS / DOCUMENT 001</span>
          <p>
            Indicative service rates and customer information about pricing,
            ownership, licensing and ongoing support.
          </p>
        </div>

        <PolicyDocument policy={policy} />

        <p className="policy-page-note">
          Prices in this document are indicative reference prices, not automatic
          quotations or binding offers. Final scope, fees, deliverables, payment
          terms and ownership or licensing arrangements must be confirmed in the
          applicable written quotation and signed agreement.
        </p>
      </section>
    </InnerPage>
  );
}
