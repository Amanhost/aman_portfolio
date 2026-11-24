import type { Metadata, Viewport } from "next";
import { Inter, Montserrat } from "next/font/google";
import WhatsAppButton from "@/components/ChatBoat/WhatsAppButton";
import { AIAssistantOverlay, ClickSparkOverlay } from "@/components/layout/ClientOverlays";
import ScrollProgress from "@/components/ui/effects/ScrollProgress";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter-loaded",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat-loaded",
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
      className={`${inter.variable} ${montserrat.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <ScrollProgress />
        <ClickSparkOverlay />
        {children}
        <WhatsAppButton />
        <AIAssistantOverlay />
      </body>
    </html>
  );
}
