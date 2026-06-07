import type { Metadata, Viewport } from "next";
import { Manrope, Fraunces } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { DscvrCursor } from "@/components/motion/DscvrCursor";
import { Nav } from "@/components/chrome/Nav";
import { Footer } from "@/components/chrome/Footer";

const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fraunces",
  style: ["italic"],
  axes: ["opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://dscvrapp.co"),
  title: { default: "dscvr — Every spot has a story.", template: "%s · dscvr" },
  description:
    "Real people film real places so you stop scrolling and start living. dscvr is the location-based discovery platform for nightlife, food, travel and hidden gems.",
  openGraph: {
    type: "website",
    siteName: "dscvr",
    title: "dscvr — Every spot has a story.",
    description: "Real people film real places so you stop scrolling and start living.",
    images: [{ url: "/og.jpg", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image", site: "@dscvrapp" },
};

export const viewport: Viewport = {
  themeColor: "#0D2D4F",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${fraunces.variable}`}>
      <head>
        {/* TODO: self-host Chillax + Switzer via next/font/local once the .otf
            files are in public/fonts/. Switzer is the workhorse UI sans —
            pairs with Chillax for accent words and complements Fraunces italic
            for editorial emphasis. */}
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=chillax@400,500,600,700&f[]=switzer@400,500,600,700&display=swap"
        />
      </head>
      <body>
        <MotionProvider>
          <ScrollProgress />
          <DscvrCursor />
          <Nav />
          <main>{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
