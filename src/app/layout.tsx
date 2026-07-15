import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import CursorGlow from "@/components/CursorGlow";
import { Analytics } from "@vercel/analytics/next"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl = "https://www.vinuaravindh.cv/";
const title = "Vinu Aravindh | Software Developer";
const description =
  "I'm a developer who likes bringing ideas to life through clean, functional interfaces.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title,
  description,
  applicationName: "Vinu Aravindh's Portfolio",
  authors: [{ name: "Vinu Aravindh", url: siteUrl }],
  creator: "Vinu Aravindh",
  keywords: [
    "Vinu Aravindh",
    "Software Developer",
    "Web Developer",
    "Full-Stack Developer",
    "Portfolio",
    "React",
    "Next.js",
  ],

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: "Vinu Aravindh's Portfolio",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/portfolio-preview.png",
        width: 1200,
        height: 630,
        alt: "Vinu Aravindh — Software Developer portfolio",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/portfolio-preview.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f172a",
  colorScheme: "dark",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Vinu Aravindh",
  url: siteUrl,
  jobTitle: "Software Developer",
  sameAs: [
    "https://github.com/vinuaravindh",
    "https://linkedin.com/in/vinuaravindh",
    "https://www.instagram.com/vinuarvndh",
    "https://letterboxd.com/vinuaravindh",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} !scroll-smooth`}>
      <body className={inter.className}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <div className="min-h-screen bg-[#0f172a] text-gray-300 font-sans">
          <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 px-8 md:px-12 lg:px-40">
            <Header />
            {children}
          </div>
        </div>
        <CursorGlow />
        <Analytics />
      </body>
    </html>
  );
}
