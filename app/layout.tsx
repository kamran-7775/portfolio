import type { Metadata, Viewport } from "next";
import { profile, skills } from "@/lib/data";
import { siteUrl } from "@/lib/site";
import { DM_Mono, Fraunces, Manrope, Syne } from "next/font/google";
import "./globals.css";

/* Headings — expressive, wide display face */
const heading = Syne({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

/* Body — clean, friendly and highly readable */
const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

/* Accent — soft italic serif for highlighted words */
const accent = Fraunces({
  variable: "--font-accent",
  subsets: ["latin"],
  style: ["italic"],
  axes: ["opsz", "SOFT"],
});

/* Labels — monospace for the small technical details */
const mono = DM_Mono({
  variable: "--font-code",
  subsets: ["latin"],
  weight: ["400", "500"],
});


const description =
  "Portfolio of Kamran Ali, a Senior MERN Stack Developer building scalable web apps with React, Next.js, Node.js, NestJS and MongoDB.";

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: "Kamran Ali — Senior MERN Stack Developer",
  description,
  keywords: ["Kamran Ali", "MERN Stack Developer", "React", "Next.js", "Node.js", "NestJS", "MongoDB", "Portfolio"],
  authors: [{ name: profile.name, url: profile.linkedin }],
  openGraph: {
    type: "website",
    title: "Kamran Ali — Senior MERN Stack Developer",
    description,
    siteName: "Kamran Ali",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kamran Ali — Senior MERN Stack Developer",
    description,
  },
};

export const viewport: Viewport = {
  themeColor: "#121212",
};

/** Structured data so search engines know who this page is about. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description,
  address: { "@type": "PostalAddress", addressCountry: profile.location },
  sameAs: [profile.github, profile.linkedin],
  knowsAbout: skills.map((s) => s.name),
  ...(siteUrl && { url: siteUrl, image: `${siteUrl}${profile.photo}` }),
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${accent.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-dvh font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        {children}
      </body>
    </html>
  );
}
