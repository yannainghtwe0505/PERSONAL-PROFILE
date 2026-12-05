import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/providers";
import { withBase } from "@/lib/base-path";
import { siteConfig } from "@/lib/data/site";
import { en } from "@/lib/i18n/en";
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
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${en.site.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: en.site.tagline,
  keywords: [
    "AI Full Stack Developer",
    "Spring Boot",
    "AWS",
    "SaaS Engineer",
    "Yan Naing Htwe",
    "Cloud Architect",
    "Next.js",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${en.site.title}`,
    description: en.site.tagline,
    images: [{ url: withBase("/og-image.svg"), width: 1200, height: 630, alt: siteConfig.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${en.site.title}`,
    description: en.site.tagline,
    images: [withBase("/og-image.svg")],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: withBase("/favicon.svg"),
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full bg-background text-foreground antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
