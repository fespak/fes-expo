import { Inter, Outfit, Caveat } from "next/font/google";
import "./globals.css";
import { OrganizationSchema, WebsiteSchema, FAQSchema } from "@/components/JsonLd";
import { GoogleAnalytics } from '@next/third-parties/google';

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const caveat = Caveat({
  variable: "--font-caveat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://www.fesexpo.com"),
  title: {
    default: "FES Study Abroad EXPO 2026 | We Engineer Your Future",
    template: "%s | FES Study Abroad EXPO",
  },
  description:
    "Join Pakistan's premier FES Study Abroad Expo this October across Lahore, Islamabad, Rawalpindi, Peshawar, Attock, Mardan, Wah Cantt., and Abbottabad. 11:00 AM – 5:00 PM. Free Entry, 100% off processing fee, and on-spot assessments from 250+ global universities.",
  keywords: [
    "FES Study Abroad EXPO",
    "Study Abroad Expo Pakistan",
    "FES EXPO 2026",
    "Study abroad fest Lahore",
    "Study abroad expo Islamabad",
    "Study abroad expo Rawalpindi",
    "Study abroad expo Peshawar",
    "Study abroad expo Abbottabad",
    "Study abroad expo Attock",
    "Study abroad expo Mardan",
    "Study abroad expo Wah Cantt",
    "Study abroad expo Wah Cantonment",
    "Study abroad expo Gujranwala",
    "education fair Pakistan 2026",
    "free study abroad counselling",
    "application fee waiver",
    "100% processing fee waiver",
    "study in UK from Pakistan",
    "study in UAE from Pakistan",
    "study in Canada from Pakistan",
    "study in USA from Pakistan",
    "study in Australia from Pakistan",
    "study in Malaysia from Pakistan",
    "study in France from Pakistan",
    "study in Germany from Pakistan",
    "study in Hungary from Pakistan",
    "study in Ireland from Pakistan",
    "study in Netherlands from Pakistan",
    "study in Sweden from Pakistan",
    "study in China from Pakistan",
    "study in New Zealand from Pakistan",
    "study in Turkey from Pakistan",
    "study in Vietnam from Pakistan",
    "study in Poland from Pakistan",
    "scholarships for Pakistani students",
    "FES Higher Education Consultants",
    "We Engineer Your Future",
  ],
  authors: [{ name: "FES Higher Education Consultants", url: "https://www.fespak.com" }],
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
    title: "FES Study Abroad EXPO 2026 | We Engineer Your Future",
    description:
      "Pakistan's premier education expo across 8 cities: Lahore, Islamabad, Rawalpindi, Peshawar, Attock, Mardan, Wah Cantt., and Abbottabad. Meet 250+ university delegates with 100% off processing fee.",
    type: "website",
    locale: "en_PK",
    url: "https://www.fesexpo.com",
    siteName: "FES Study Abroad EXPO 2026",
    images: [
      {
        url: "/fes-study-abroad-expo.jpg",
        width: 1080,
        height: 1080,
        alt: "FES Study Abroad Expo 2026 - We Engineer Your Future",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "FES Study Abroad EXPO 2026 | We Engineer Your Future",
    description:
      "Join Pakistan's premier FES Study Abroad Expo this October across 8 cities. 100% Free Entry, 100% off processing fee & on-spot assessments.",
    images: ["/fes-study-abroad-expo.jpg"],
    creator: "@fespakistan",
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
      <body className={`${inter.variable} ${outfit.variable} ${caveat.variable} antialiased bg-[#021a0e] text-white`}>
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
