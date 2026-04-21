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
  metadataBase: new URL("https://fesexpo.com"),
  title: {
    default: "FES Study Abroad FEST 2026 | Pakistan's Premier Education Festival",
    template: "%s | FES Study Abroad FEST",
  },
  description:
    "Join FES Study Abroad FEST 2026 - Pakistan's largest education fair. Meet university representatives from UK, USA, Australia, Canada, Germany, New Zealand, Ireland and more. Free IELTS masterclass, scholarships & visa guidance across 7 key cities this May.",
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
    "IELTS masterclass Pakistan",
    "IELTS preparation Pakistan",
    "free IELTS masterclass 2026",
    "British Council certified IELTS training",
    "IELTS tips and strategies",
    "free IELTS training",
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
    title: "FES Study Abroad FEST 2026 | Pakistan's Premier Education Festival",
    description:
      "Your gateway to global education success. Meet top universities, attend free IELTS masterclass, and get expert counselling. May 2026 across 7 cities in Pakistan.",
    type: "website",
    locale: "en_PK",
    url: "https://fesexpo.com",
    siteName: "FES Study Abroad FEST 2026",
    images: [
      {
        url: "/images/hero2.jpg",
        width: 1200,
        height: 630,
        alt: "FES Study Abroad FEST 2026 - Pakistan Education Fair",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FES Study Abroad FEST 2026 | Pakistan's Premier Education Festival",
    description:
      "Your gateway to global education success. Meet top universities, attend free IELTS masterclass, and get expert counselling. May 2026 across 7 cities in Pakistan.",
    images: ["/images/hero2.jpg"],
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
    canonical: "https://fesexpo.com",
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

