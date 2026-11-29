import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import WhatsAppButton from "@/components/ChatBoat/WhatsAppButton";
import AmbientBackground from "@/components/layout/AmbientBackground";
import BackToTop from "@/components/layout/BackToTop";
import { AIAssistantOverlay, ClickSparkOverlay } from "@/components/layout/ClientOverlays";
import CursorGlow from "@/components/layout/CursorGlow";
import Footer from "@/components/layout/Footer";
import Providers from "@/components/layout/Providers";
import SiteHeader from "@/components/layout/SiteHeader";
import ScrollProgress from "@/components/ui/effects/ScrollProgress";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-loaded",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display-loaded",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  formatDetection: { telephone: false },
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: siteConfig.name,
    title: "Aman Prakash | Frontend Developer",
    description: siteConfig.ogDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Prakash | Frontend Developer",
    description: "Frontend Developer specializing in React and modern UI development.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <Providers>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-ink-950"
          >
            Skip to main content
          </a>
          <ScrollProgress showPercent={false} />
          <AmbientBackground />
          <CursorGlow />
          <ClickSparkOverlay />
          <SiteHeader />
          <main id="main-content" className="relative">
            {children}
          </main>
          <Footer />
          <BackToTop />
          <WhatsAppButton />
          <AIAssistantOverlay />
        </Providers>
      </body>
    </html>
  );
}
