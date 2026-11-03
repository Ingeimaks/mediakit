import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { siteUrl } from "@/lib/config";
import { en } from "@/locales/en";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const title = en.meta.title;
const description = en.meta.description;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Giovanni Mannara",
  alternateName: "Ingeimaks",
  jobTitle: "Tech content creator",
  email: "info@ingeimaks.it",
  sameAs: [
    "https://youtube.com/@ingeimaks",
    "https://instagram.com/ingeimaks",
    "https://facebook.com/ingeimaks",
    "https://tiktok.com/@ingeimaks",
    "https://t.me/ingeimaks",
  ],
};

export const metadata: Metadata = {
  title,
  description,
  metadataBase: new URL(siteUrl),
  openGraph: {
    title,
    description,
    url: siteUrl,
    type: "website",
    locale: "en_US",
    alternateLocale: ["it_IT"],
    siteName: "INGEIMAKS Media Kit",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  icons: {
    icon: process.env.NODE_ENV === "production" ? "/mediakit/100x100.ico" : "/100x100.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
