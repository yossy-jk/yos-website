import PublicAssistant from '@/components/PublicAssistant'
import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import AnalyticsConsent from "@/components/AnalyticsConsent";
import ServiceChecklistPopup from '@/components/ServiceChecklistPopup'
import ScrollManager from "@/components/ScrollManager";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-montserrat",
  weight: ["400", "600", "700"],
});

export const metadata: Metadata = {
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large', 'max-video-preview': -1 } },
  verification: {
    google: "y_reMqD1jgJLEUomnBsCqbMF-ZrEZs0dcbQiMlpSZDE",
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=yos-oct06', sizes: 'any' },
      { url: '/favicon-32.png?v=yos-oct06', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-192.png?v=yos-oct06', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png?v=yos-oct06',
  },
  title: "Outsourced Property Team Newcastle | Your Office Space",
  description: "Your Office Space is an outsourced property team. We partner with businesses to take the strain out of growing.",
  metadataBase: new URL("https://www.yourofficespace.au"),
  openGraph: {
    title: "Outsourced Property Team Newcastle | Your Office Space",
    description: "Your Office Space is an outsourced property team. We partner with businesses to take the strain out of growing.",
    url: "https://www.yourofficespace.au",
    siteName: "Your Office Space",
    locale: "en_AU",
    type: "website",
    images: [{ url: "/og/og-default.png", width: 1200, height: 630, alt: "Your Office Space" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Outsourced Property Team Newcastle | Your Office Space",
    description: "Your Office Space is an outsourced property team. We partner with businesses to take the strain out of growing.",
    images: ["/og/og-default.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU" className={`scroll-smooth ${montserrat.variable}`}>
      <head><link rel="describedby" href="/llms.txt" type="text/plain" /></head>
      <body><ScrollManager />{children}<AnalyticsConsent /><PublicAssistant /><ServiceChecklistPopup enabled={process.env.SERVICE_CHECKLISTS_ENABLED === 'true'} /></body>
    </html>
  );
}
