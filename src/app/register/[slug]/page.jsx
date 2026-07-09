import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import RegisterPageClient from "./RegisterPageClient";

// Generate static params for SSG
export async function generateStaticParams() {
  // Pre-render the study-work-around-the-globe page
  return [
    { slug: "study-work-around-the-globe" },
  ];
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;
  
  // Convert slug to readable title
  const title = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title: `Register for ${title}`,
    description: `Register for FES ${title} 2026. Free entry to Pakistan's premier education expo featuring 250+ universities from UK, USA, Australia, Canada and more. Get expert counselling, free IELTS masterclass, and scholarship guidance.`,
    keywords: [
      `${title} registration`,
      "FES Expo registration",
      "study abroad expo Pakistan registration",
      "education expo Pakistan 2026",
      "free education fair registration",
      "IELTS masterclass registration",
      "university fair Pakistan",
    ],
    openGraph: {
      title: `Register - FES ${title} 2026`,
      description: `Secure your spot at FES ${title}. Meet 250+ university representatives, attend free IELTS masterclass, and get personalized counselling.`,
      type: "website",
      url: `https://www.fesexpo.com/register/${slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title: `Register - FES ${title} 2026`,
      description: `Secure your spot at FES ${title}. Meet 250+ university representatives from UK, USA, Australia, Canada and more.`,
    },
    alternates: {
      canonical: `https://www.fesexpo.com/register/${slug}`,
    },
  };
}

export default function EventRegistrationPage({ params }) {
  return <RegisterPageClient params={params} />;
}
