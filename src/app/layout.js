import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "FES Study Abroad Expo 2026 | Pakistan's Premier Education Expo",
  description:
    "Join FES Study Abroad Expo 2026 in Peshawar, Rawalpindi, Gujranwala & Lahore. Meet university representatives, attend free IELTS masterclasses, and get personalized counselling for UK, USA, Australia, Canada & more.",
  keywords: [
    "study abroad",
    "education expo",
    "Pakistan",
    "FES Consultants",
    "IELTS",
    "scholarship",
    "UK universities",
    "USA universities",
    "Australia universities",
    "Canada universities",
    "international education",
    "2026",
  ],
  authors: [{ name: "FES Consultants" }],
  icons: {
    icon: "/images/logo.png",
    shortcut: "/images/logo.png",
    apple: "/images/logo.png",
  },
  openGraph: {
    title: "FES Study Abroad Expo 2026",
    description:
      "Your gateway to global education success. Join us in February 2026 across 4 cities in Pakistan.",
    type: "website",
    locale: "en_PK",
    siteName: "FES Study Abroad Expo 2026",
  },
  twitter: {
    card: "summary_large_image",
    title: "FES Study Abroad Expo 2026",
    description:
      "Your gateway to global education success. Join us in February 2026 across 4 cities in Pakistan.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
