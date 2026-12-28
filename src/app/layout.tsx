import type { Metadata, Viewport } from "next";
import { DM_Mono, Instrument_Sans, Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { PROFILE_DATA } from "@/content/profile";

const schibsted = Schibsted_Grotesk({
  subsets: ["latin"],
  weight: "700",
  variable: "--font-schibsted",
  display: "swap",
});

const instrument = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-instrument",
  display: "swap",
});

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

const title = "Mohamed Hameesh C, Flutter Developer & Product Engineer";
const description =
  "Flutter developer in Kerala, India with 2.5+ years of experience. Builds and releases Android and iOS apps, including 7+ white-label apps on Google Play and the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE_DATA.siteUrl),
  title,
  description,
  keywords: [
    "Mohamed Hameesh C",
    "Flutter Developer",
    "Product Engineer",
    "Mobile Engineer",
    "Multi-tenant Architecture",
    "Clean Architecture",
    "Kerala",
    "India",
  ],
  authors: [{ name: "Mohamed Hameesh C" }],
  creator: "Mohamed Hameesh C",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    title,
    description,
    siteName: "Mohamed Hameesh C",
  },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#faf7ef",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${schibsted.variable} ${instrument.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
