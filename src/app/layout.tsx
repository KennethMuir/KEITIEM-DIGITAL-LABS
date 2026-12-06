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
        {children}
      </body>
    </html>
  );
}
