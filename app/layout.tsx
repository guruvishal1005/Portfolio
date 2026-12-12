import type { Metadata, Viewport } from "next";
import { Fira_Code } from "next/font/google";
import { profile, siteUrl } from "@/data/portfolio";
import "./globals.css";

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

const title = "Guru Vishal | Cybersecurity Engineer & Threat Intelligence Analyst";
const ogAlt = `${profile.name}: Cybersecurity Engineer & Threat Intelligence Analyst`;
const description =
  "Portfolio of Guru Vishal, a Cybersecurity Engineer and Threat Intelligence Analyst from Chennai who tracks ransomware groups, writes threat reports and builds security automation.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Guru Vishal",
    "Cybersecurity Engineer",
    "Threat Intelligence Analyst",
    "Cyber Threat Intelligence",
    "Ransomware Research",
    "Security Researcher",
    "Digital Forensics",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  alternates: { canonical: "/" },
  openGraph: {
    title,
    description: profile.tagline,
    url: "/",
    siteName: profile.name,
    locale: "en_US",
    type: "website",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: ogAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.tagline,
    images: [{ url: "/og-image.png", alt: ogAlt }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#282C33",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  url: siteUrl,
  image: `${siteUrl}/profile-hero.webp`,
  jobTitle: profile.roles[0],
  knowsAbout: ["Cyber Threat Intelligence", "Ransomware", "OSINT", "Digital Forensics", "Security Automation"],
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressCountry: "IN" },
  sameAs: Object.values(profile.socials),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={firaCode.variable}>
      <body className="font-mono antialiased">
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
