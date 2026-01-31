import { Inter } from "next/font/google";
import "./globals.css";
import { OrganizationSchema, WebsiteSchema, FAQSchema } from "@/components/JsonLd";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://fesexpo.com"),
  title: {
    default: "FES Expo 2026 | Pakistan's Premier Study Abroad Education Expo",
    template: "%s | FES Study Abroad Expo",
  },
  description:
    "Join FES Study Abroad Expo 2026 - Pakistan's largest education fair. Meet 250+ university representatives from UK, USA, Australia, Canada, and more. Free IELTS masterclass, scholarships & visa guidance in Peshawar, Rawalpindi, Gujranwala & Lahore.",
  keywords: [
    // Primary keywords
    "FES Expo",
    "fesexpo",
    "FES Study Abroad Expo",
    "study abroad expo Pakistan",
    "education expo Pakistan",
    "education fair Pakistan 2026",
    // Location-based keywords
    "study abroad expo Lahore",
    "study abroad expo Peshawar",
    "study abroad expo Rawalpindi",
    "study abroad expo Gujranwala",
    "education expo Lahore 2026",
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
    // Service keywords
    "IELTS masterclass Pakistan",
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
  authors: [{ name: "FES Consultants", url: "https://fesconsultants.com" }],
  creator: "FES Consultants",
  publisher: "FES Consultants",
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
    title: "FES Expo 2026 | Pakistan's Premier Study Abroad Education Expo",
    description:
      "Your gateway to global education success. Meet 250+ universities, attend free IELTS masterclass, and get expert counselling. February 2026 in Peshawar, Rawalpindi, Gujranwala & Lahore.",
    type: "website",
    locale: "en_PK",
    url: "https://fesexpo.com",
    siteName: "FES Study Abroad Expo 2026",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "FES Study Abroad Expo 2026 - Pakistan Education Fair",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FES Expo 2026 | Pakistan's Premier Study Abroad Education Expo",
    description:
      "Your gateway to global education success. Meet 250+ universities, attend free IELTS masterclass, and get expert counselling. February 2026 across 4 cities in Pakistan.",
    images: ["/images/hero.jpg"],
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
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}

