import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CustomCursor from "@/components/layout/CustomCursor";
import PageTransition from "@/components/layout/PageTransition";
import GlyphField from "@/components/layout/GlyphField";
import Byte from "@/components/byte/ByteSafe";
import { Inter, Source_Code_Pro, Pixelify_Sans } from "next/font/google";
import { profile } from "@/lib/data";
import { SITE_URL } from "@/lib/site";

// Fonts are bundled with the site (no render-blocking request to Google Fonts).
// Each exposes a CSS variable used by Tailwind and by the canvas animations.
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});
const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
});
const pixelifySans = Pixelify_Sans({
  subsets: ["latin"],
  weight: ["700"],
  variable: "--font-pixel",
  display: "swap",
});

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name} — Full-Stack Developer & BSIT Student`,
    template: `%s | ${profile.name}`,
  },
  description: profile.heroDescription,
  keywords: [
    "Paul Anthony Pancho",
    "Full-Stack Developer",
    "BS Information Technology Student",
    "Polytechnic University of the Philippines",
    "PHP",
    "MySQL",
    "Web Developer",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    title: `${profile.name} — Full-Stack Developer & BSIT Student`,
    description: profile.heroDescription,
    siteName: profile.name,
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.name}, Full-Stack Developer`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — Full-Stack Developer & BSIT Student`,
    description: profile.heroDescription,
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    // Paul's photo. Google Search wants a multiple of 48px (48/96); 32 is for browser tabs.
    icon: [
      { url: "/favicon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/favicon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
    ],
    apple: "/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#080A0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${sourceCodePro.variable} ${pixelifySans.variable}`}
    >
      <body className="font-sans antialiased selection:bg-primary/70">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <GlyphField />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-radial-glow"
        />
        <div aria-hidden className="film-grain pointer-events-none fixed inset-0 -z-10" />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <PageTransition>
          <main id="main-content">{children}</main>
        </PageTransition>
        <Footer />
        <Byte />
      </body>
    </html>
  );
}
