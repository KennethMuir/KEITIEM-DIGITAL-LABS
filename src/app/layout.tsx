import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://keitiemdigitallabs.com"),
  title: {
    default: "KEITIEM DIGITAL LABS | Digital Experiences. Smarter Business.",
    template: "%s | KEITIEM DIGITAL LABS",
  },
  description:
    "KEITIEM DIGITAL LABS creates exceptional websites, custom SaaS applications and e-commerce solutions for ambitious businesses in Kenya and worldwide.",
  applicationName: "KEITIEM DIGITAL LABS",
  keywords: [
    "Web Design",
    "Website Development",
    "SaaS Development",
    "E-Commerce",
    "Digital Solutions",
    "Kenya",
  ],
  openGraph: {
    url: "https://keitiemdigitallabs.com",
    siteName: "KEITIEM DIGITAL LABS",
    title: "KEITIEM DIGITAL LABS",
    description:
      "Digital experiences. Smarter business. Websites, SaaS and e-commerce solutions.",
    type: "website",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://keitiemdigitallabs.com/#organization",
      name: "KEITIEM DIGITAL LABS",
      url: "https://keitiemdigitallabs.com/",
      logo: {
        "@type": "ImageObject",
        url: "https://keitiemdigitallabs.com/images/keitiem-digital-labs-logo.webp",
      },
      description:
        "KEITIEM DIGITAL LABS creates websites, custom SaaS applications, e-commerce solutions and business systems for ambitious businesses in Kenya and worldwide.",
      telephone: "+254702734775",
      areaServed: ["Kenya", "Worldwide"],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+254702734775",
          contactType: "customer support",
          availableLanguage: ["English"],
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://keitiemdigitallabs.com/#website",
      url: "https://keitiemdigitallabs.com/",
      name: "KEITIEM DIGITAL LABS",
      publisher: {
        "@id": "https://keitiemdigitallabs.com/#organization",
      },
      inLanguage: "en",
    },
    {
      "@type": "Service",
      "@id": "https://keitiemdigitallabs.com/web-design#service",
      name: "Web Design and Website Development",
      serviceType: "Business website design and development",
      provider: {
        "@id": "https://keitiemdigitallabs.com/#organization",
      },
      areaServed: ["Kenya", "Worldwide"],
      url: "https://keitiemdigitallabs.com/web-design",
    },
    {
      "@type": "Service",
      "@id": "https://keitiemdigitallabs.com/saas-ecommerce#service",
      name: "SaaS and E-Commerce Development",
      serviceType: "Custom SaaS platforms and e-commerce solutions",
      provider: {
        "@id": "https://keitiemdigitallabs.com/#organization",
      },
      areaServed: ["Kenya", "Worldwide"],
      url: "https://keitiemdigitallabs.com/saas-ecommerce",
    },
    {
      "@type": "Service",
      "@id": "https://keitiemdigitallabs.com/services#service",
      name: "Custom Software and Digital Business Systems",
      serviceType: "Custom software, business systems and digital solutions",
      provider: {
        "@id": "https://keitiemdigitallabs.com/#organization",
      },
      areaServed: ["Kenya", "Worldwide"],
      url: "https://keitiemdigitallabs.com/services",
    },
  ],
};
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-N5TKQBKB');`,
          }}
        />
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-N5TKQBKB"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />        {children}
      </body>
    </html>
  );
}
