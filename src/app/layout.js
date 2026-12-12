import { Inter, Outfit, Montserrat } from "next/font/google";
import "./globals.css";
import { OrganizationSchema, WebsiteSchema, FAQSchema } from "@/components/JsonLd";
import { GoogleAnalytics } from '@next/third-parties/google';
import { expoEvent } from "@/data/expoData";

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

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const viewport = {
  themeColor: "#1238d8",
};

export const metadata = {
  metadataBase: new URL("https://www.fesexpo.com"),
  title: {
    default: "FES In-House Expo 26 | 15–22 December 2026",
    template: "%s | FES In-House Expo 26",
  },
  description: expoEvent.description,
  keywords: [
    "FES In-House Expo 26",
    "FES Expo December 2026",
    "Study Abroad Expo Pakistan",
    "FES EXPO 2026",
    "Study abroad fest Lahore",
    "Study abroad expo Islamabad",
    "Study abroad expo Rawalpindi",
    "Study abroad expo Peshawar",
    "Study abroad expo Abbottabad",
    "Study abroad expo Wah Cantt",
    "Study abroad expo Wah Cantonment",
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
    title: "FES In-House Expo 26 | 15–22 December 2026",
    description: expoEvent.description,
    type: "website",
    locale: "en_PK",
    url: "https://www.fesexpo.com",
    siteName: expoEvent.name,
    images: [{ ...expoEvent.image, type: "image/jpeg" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FES In-House Expo 26 | 15–22 December 2026",
    description: expoEvent.description,
    images: [{ url: expoEvent.image.url, alt: expoEvent.image.alt }],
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
      <body className={`${inter.variable} ${outfit.variable} ${montserrat.variable} antialiased bg-ice text-ink`}>
        {children}
        {process.env.NEXT_PUBLIC_GA_ID && (
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />
        )}
      </body>
    </html>
  );
}
