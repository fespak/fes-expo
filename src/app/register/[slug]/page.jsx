import { connectDB } from "@/lib/db/connect";
import Event from "@/lib/db/models/Event";
import RegisterPageClient from "./RegisterPageClient";

// Helper to fetch event from DB directly
async function getEventData(slug) {
  try {
    await connectDB();
    const event = await Event.findOne({ slug, isPublic: true })
      .populate('cities')
      .lean();
    if (event) {
      return JSON.parse(JSON.stringify(event));
    }
  } catch (error) {
    console.error("Error fetching event in page.jsx from DB:", error);
  }
  return null;
}

// Generate static params from active DB events
export async function generateStaticParams() {
  try {
    await connectDB();
    const events = await Event.find({ isPublic: true }).select('slug').lean();
    if (events && events.length > 0) {
      return events.map((e) => ({ slug: e.slug }));
    }
  } catch (error) {
    console.error("Error generating static params from DB:", error);
  }

  return [
    { slug: "study-abroad-expo-october-2026" },
    { slug: "study-abroad-expo" },
    { slug: "study-work-around-the-globe" },
  ];
}

// Generate metadata dynamically from DB
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const event = await getEventData(slug);
  
  // Pull directly from DB event record if available
  const eventName = event?.name || slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const eventDescription = event?.description || `Register for ${eventName}.`;
  const coverImage = event?.coverImage || "/fes-study-abroad-expo.jpg";

  return {
    title: `Register for ${eventName}`,
    description: eventDescription,
    keywords: [
      `${eventName} registration`,
      "FES Expo registration",
      "study abroad expo Pakistan registration",
      "education expo Pakistan",
      "free education fair registration",
      "application fee waiver registration",
      "university fair Pakistan",
    ],
    openGraph: {
      title: `Register - ${eventName}`,
      description: eventDescription,
      type: "website",
      url: `https://www.fesexpo.com/register/${slug}`,
      images: [
        {
          url: coverImage,
          alt: eventName,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `Register - ${eventName}`,
      description: eventDescription,
      images: [coverImage],
    },
    alternates: {
      canonical: `https://www.fesexpo.com/register/${slug}`,
    },
  };
}

export default async function EventRegistrationPage({ params }) {
  const { slug } = await params;
  const initialEvent = await getEventData(slug);
  return <RegisterPageClient slug={slug} initialEvent={initialEvent} />;
}
