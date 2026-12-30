import type { Metadata } from "next";
import "./globals.css";
import "./motion.css";
import "./theme.css";
import "./project-previews.css";
import "./contact.css";
import "./fonts.css";
import "./rebuild.css";
import "./showcase.css";
import "./nexus.css";
import "./reference.css";
import { themeBootstrap } from "../components/theme";
import { getSiteUrl, siteTitle, siteDescription } from "../lib/site";

const site = getSiteUrl();
const socialImage = site ? new URL("/share-card.png", site).href : undefined;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  applicationName: "Ashutosh Mishra Portfolio",
  authors: [{ name: "Ashutosh Mishra" }],
  ...(site ? { metadataBase: site, alternates: { canonical: site.href } } : {}),
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    type: "website",
    locale: "en_US",
    siteName: "Ashutosh Mishra Portfolio",
    ...(site ? { url: site.href } : {}),
    ...(socialImage ? { images: [{ url: socialImage, width: 1200, height: 630, alt: "Ashutosh Mishra, software developer portfolio" }] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: siteTitle,
    description: siteDescription,
    ...(socialImage ? { images: [socialImage] } : {}),
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/inter-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
