import type { Metadata } from "next";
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

export const metadata: Metadata = {
  title: "Kamran Ali — Senior MERN Stack Developer",
  description:
    "Portfolio of Kamran Ali, a Senior MERN Stack Developer building scalable web apps with React, Next.js, Node.js, NestJS and MongoDB.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${heading.variable} ${body.variable} ${accent.variable} ${mono.variable} antialiased`}
    >
      <body className="min-h-dvh font-sans">{children}</body>
    </html>
  );
}
