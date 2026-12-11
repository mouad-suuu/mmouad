import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "@fontsource/cinzel/500.css";
import "@fontsource/cinzel/700.css";
import { PROFILE } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const SITE_URL = "https://mmouad.vercel.app";
const SITE_TITLE =
  "Mouad Mennioui — Software Engineer (AI Infrastructure, Systems & Full-Stack)";
const SITE_DESCRIPTION =
  "Mouad Mennioui is a software engineer in Morocco (1337 / 42 Network) building AI infrastructure (local RAG, INT8 ASR quantization), Linux kernel tooling, custom SQL databases, and full-stack web applications.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: PROFILE.name,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: PROFILE.name,
  url: SITE_URL,
  jobTitle: `Software Engineer — ${PROFILE.role}`,
  description: SITE_DESCRIPTION,
  email: `mailto:${PROFILE.email}`,
  address: {
    "@type": "PostalAddress",
    addressCountry: "MA",
  },
  affiliation: [
    {
      "@type": "EducationalOrganization",
      name: PROFILE.school,
    },
    {
      "@type": "Organization",
      name: "Praxis1337",
      url: PROFILE.praxisUrl,
    },
  ],
  knowsAbout: [
    "AI Infrastructure",
    "Retrieval-Augmented Generation",
    "ASR Quantization",
    "Linux Kernel Tooling",
    "Systems Programming",
    "SQL Database Internals",
    "Full-Stack Web Development",
    "React Native",
  ],
  sameAs: [PROFILE.githubUrl, PROFILE.linkedinUrl],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-cavern text-ivory min-h-screen">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}
