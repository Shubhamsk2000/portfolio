import type { Metadata } from "next";
import { Geist, Geist_Mono, Cinzel_Decorative } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import IntroLoader from "@/components/IntroLoader";
import SiteMotion from "@/components/SiteMotion";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const cinzelDecorative = Cinzel_Decorative({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-cinzel-decorative",
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  preload: false, // small labels only: not worth holding up the first paint
  subsets: ["latin"],
});

// link previews (LinkedIn, WhatsApp…) need full addresses; the picture is app/opengraph-image.jpg
const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "https://portfolio-ten-jade-99.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", siteName: "Shubham Kondhalkar", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  title: "Shubham Kondhalkar | Software Engineer",
  description: "Portfolio website of Shubham Kondhalkar, a software engineer specializing in web development and cloud technologies.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cinzelDecorative.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <IntroLoader year={String(new Date().getFullYear())} />
        <SmoothScroll />
        {children}
        <SiteMotion />
      </body>
    </html>
  );
}
