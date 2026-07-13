import { Inter } from "next/font/google";
import "./globals.css";
import { OrganizationSchema, WebsiteSchema, FAQSchema } from "@/components/JsonLd";
import { GoogleAnalytics } from '@next/third-parties/google';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.fesexpo.com"),
  title: {
    default: "Study + Work Around the Globe 2026 | FES Education & Career Expo",
    template: "%s | FES Study & Work Expo",
  },
  description:
    "Join Pakistan's premier FES Study & Work Around the Globe Expo this July. Meet top representatives from Malaysia, China, Türkiye, South Korea, Thailand & Dubai. Get 100% off processing fee & on-the-spot assessments across 6 cities.",
  keywords: [
    // Primary keywords
    "FES FEST",
    "fesfest",
    "FES Study Abroad FEST",
    "study abroad fest Pakistan",
    "education fest Pakistan",
    "education fair Pakistan 2026",
    // Location-based keywords
    "study abroad fest Lahore",
    "study abroad fest Peshawar",
    "study abroad fest Rawalpindi",
    "study abroad fest Gujranwala",
    "education fest Lahore 2026",
    "education fair Punjab",
    // Study abroad keywords
    "study abroad Pakistan",
    "study in UK from Pakistan",
    "study in USA from Pakistan",
    "study in Australia from Pakistan",
    "study in Canada from Pakistan",
    "study in Europe from Pakistan",
    "study in Turkey from Pakistan",
    "study in UAE from Pakistan",
    "study in Malaysia from Pakistan",
    "study in New Zealand from Pakistan",
    "study in Ireland from Pakistan",
    "study in Singapore from Pakistan",
    "study in Germany from Pakistan",
    // Service keywords
    "study and work abroad",
    "work permit guidance",
    "application fee waiver",
    "study in Malaysia from Pakistan",
    "study in South Korea from Pakistan",
    "study in Dubai from Pakistan",
    "scholarship opportunities Pakistan",
    "university admission counselling",
    "visa guidance Pakistan",
    "international education consultants",
    // Brand keywords
    "FES Consultants",
    "FES Education",
    "FES Pakistan",
    // General education keywords
    "overseas education Pakistan",
    "foreign education consulting",
    "university fair Pakistan",
    "higher education abroad",
    "international universities",
    "undergraduate abroad Pakistan",
    "postgraduate abroad Pakistan",
    "masters abroad Pakistan",
  ],
  authors: [{ name: "FES Higher Education Consultants", url: "https://fesconsultants.com" }],
  creator: "FES Higher Education Consultants",
  publisher: "FES Higher Education Consultants",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "Study + Work Around the Globe 2026 | FES Education & Career Expo",
    description:
      "Join Pakistan's premier FES Study & Work Around the Globe Expo this July. Meet top representatives from Malaysia, China, Türkiye, South Korea, Thailand & Dubai. Get 100% off processing fee & on-the-spot assessments across 6 cities.",
    type: "website",
    locale: "en_PK",
    url: "https://www.fesexpo.com",
    siteName: "FES Study & Work Around the Globe 2026",
    images: [
      {
        url: "/images/hero3.jpeg",
        width: 1200,
        height: 630,
        alt: "FES Study & Work Around the Globe Expo 2026 - Pakistan Education Fair",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Study + Work Around the Globe 2026 | FES Education & Career Expo",
    description:
      "Join Pakistan's premier FES Study & Work Around the Globe Expo this July. Meet top representatives from Malaysia, China, Türkiye, South Korea, Thailand & Dubai. Get 100% off processing fee & on-the-spot assessments across 6 cities.",
    images: ["/images/hero3.jpeg"],
    creator: "@fesconsultants",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://www.fesexpo.com",
  },
  category: "Education",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <OrganizationSchema />
        <WebsiteSchema />
        <FAQSchema />
      </head>
      <body className={`${inter.variable} antialiased`}>
        {children}
        <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
      </body>
    </html>
  );
}

