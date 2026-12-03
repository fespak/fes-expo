import RegisterPageClient from "./RegisterPageClient";
import { expoEvent } from "@/data/expoData";

// Generate static params for SSG
export async function generateStaticParams() {
  return [
    { slug: expoEvent.slug },
    { slug: "study-abroad-expo" },
    { slug: "study-work-around-the-globe" },
  ];
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const { slug } = await params;

  if (slug === expoEvent.slug) {
    const title = `Register for ${expoEvent.name} | December 2026`;
    const url = `https://www.fesexpo.com${expoEvent.registrationPath}`;

    return {
      title: { absolute: title },
      description: expoEvent.description,
      keywords: [
        expoEvent.name,
        "FES In-House Expo registration",
        "December 2026 study abroad expo",
        "Lahore Islamabad Rawalpindi Wah Cantt Abbottabad Peshawar",
        "free education fair registration",
      ],
      openGraph: {
        title,
        description: expoEvent.description,
        type: "website",
        locale: "en_PK",
        siteName: expoEvent.name,
        url,
        images: [{ ...expoEvent.image, type: "image/jpeg" }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description: expoEvent.description,
        images: [{ url: expoEvent.image.url, alt: expoEvent.image.alt }],
      },
      alternates: { canonical: url },
    };
  }
  
  // Convert slug to readable title
  const rawTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  // Ensure year is not duplicated if already present in the slug
  const titleWithYear = /\b20\d\d\b/.test(rawTitle) ? rawTitle : `${rawTitle} 2026`;

  return {
    title: `Register for ${rawTitle}`,
    description: `Register for FES ${titleWithYear}. Free entry to Pakistan's premier education expo featuring 250+ universities. Get expert counselling, 100% off processing fee, and scholarship guidance.`,
    keywords: [
      `${rawTitle} registration`,
      "FES Expo registration",
      "study abroad expo Pakistan registration",
      "education expo Pakistan 2026",
      "free education fair registration",
      "application fee waiver registration",
      "university fair Pakistan",
    ],
    openGraph: {
      title: `Register - FES ${titleWithYear}`,
      description: `Secure your spot at FES ${titleWithYear}. Meet 250+ university representatives, get 100% off processing fee, and get personalized counselling.`,
      type: "website",
      url: `https://www.fesexpo.com/register/${slug}`,
      images: [
        {
          url: "/fes-study-abroad-expo.jpg",
          width: 1080,
          height: 1080,
          alt: `FES ${titleWithYear} - We Engineer Your Future`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Register - FES ${titleWithYear}`,
      description: `Secure your spot at FES ${titleWithYear}. Meet 250+ university representatives from UK, USA, Australia, Canada and more.`,
      images: ["/fes-study-abroad-expo.jpg"],
    },
    alternates: {
      canonical: `https://www.fesexpo.com/register/${slug}`,
    },
  };
}

export default function EventRegistrationPage({ params }) {
  return <RegisterPageClient params={params} />;
}
