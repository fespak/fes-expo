// JSON-LD Structured Data Component for FES Study Abroad FEST
// This helps search engines understand the content better

export function OrganizationSchema() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FES Higher Education Consultants",
    alternateName: "FES Study & Work Expo",
    url: "https://www.fesexpo.com",
    logo: "https://www.fesexpo.com/images/logo.png",
    description:
      "Pakistan's leading education consultancy providing study & work abroad guidance to Malaysia, China, Türkiye, South Korea, Thailand, and Dubai.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
      addressLocality: "Lahore",
    },
    sameAs: [
      "https://www.facebook.com/fesconsultants",
      "https://www.instagram.com/fesconsultants",
      "https://www.linkedin.com/company/fesconsultants",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      availableLanguage: ["English", "Urdu"],
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationData) }}
    />
  );
}

export function EventSchema({ events }) {
  const eventsData = events.map((event) => ({
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: `FES Study & Work Around the Globe 2026 - ${event.city}`,
    description: `Join the FES Study & Work Around the Globe Expo in ${event.city}. Meet university representatives and get personalized counselling for study + work options in Malaysia, China, Türkiye, South Korea, Thailand, and Dubai.`,
    startDate: `2026-07-${event.date.split(" ")[0].replace(/\D/g, "").padStart(2, "0")}T11:00:00+05:00`,
    endDate: `2026-07-${event.date.split(" ")[0].replace(/\D/g, "").padStart(2, "0")}T17:00:00+05:00`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.location.split(",")[0],
      address: {
        "@type": "PostalAddress",
        streetAddress: event.location,
        addressLocality: event.city,
        addressCountry: "PK",
      },
    },
    organizer: {
      "@type": "Organization",
      name: "FES Higher Education Consultants",
      url: "https://fesconsultants.com",
    },
    image: "https://www.fesexpo.com/images/hero3.jpeg",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      url: `https://www.fesexpo.com/register/${event.city.toLowerCase()}`,
    },
    performer: {
      "@type": "Organization",
      name: "International University Representatives",
    },
    isAccessibleForFree: true,
    audience: {
      "@type": "Audience",
      audienceType: "Students seeking international education and career opportunities",
    },
  }));

  return (
    <>
      {eventsData.map((eventData, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(eventData) }}
        />
      ))}
    </>
  );
}

export function WebsiteSchema() {
  const websiteData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FES Study & Work Around the Globe 2026",
    alternateName: "FES Study & Work Expo",
    url: "https://www.fesexpo.com",
    description:
      "Pakistan's premier study & work expo featuring opportunities in Malaysia, China, Türkiye, South Korea, Thailand, Dubai and more.",
    publisher: {
      "@type": "Organization",
      name: "FES Higher Education Consultants",
      logo: {
        "@type": "ImageObject",
        url: "https://www.fesexpo.com/images/logo.png",
      },
    },
    inLanguage: "en-PK",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteData) }}
    />
  );
}

export function BreadcrumbSchema({ items }) {
  const breadcrumbData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbData) }}
    />
  );
}

export function FAQSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What is FES Study & Work Around the Globe Expo 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FES Study & Work Around the Globe Expo 2026 is Pakistan's premier international education and career event where students can meet representatives from universities across Malaysia, China, Türkiye, South Korea, Thailand, and Dubai. The Expo features 100% off processing fees and personalized counselling.",
        },
      },
      {
        "@type": "Question",
        name: "Where will the FES Expo be held in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The FES Study & Work Around the Globe Expo 2026 will be held in 6 cities across Pakistan: Peshawar (July 11), Abbottabad (July 13), Attock (July 14), Mardan (July 15), Rawalpindi (July 16), and Lahore (July 18).",
        },
      },
      {
        "@type": "Question",
        name: "Is entry to FES Expo free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, entry to the FES Study & Work Around the Globe Expo is completely free. Students can register online to secure their spot and gain access to all sessions and assessments.",
        },
      },
      {
        "@type": "Question",
        name: "Which countries are represented at the Expo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Expo features opportunities in Malaysia, China, Türkiye, South Korea, Thailand, and Dubai.",
        },
      },
      {
        "@type": "Question",
        name: "What is the 100% Processing Fee Waiver?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The 100% Processing Fee Waiver is an exclusive promotion during the July 2026 Expo. Students who register and apply to partner universities during the event will pay zero application processing fees.",
        },
      },
      {
        "@type": "Question",
        name: "What should I bring to the Expo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bring your academic records, transcripts, and passport copies. This will help maximize your one-on-one sessions and enable direct spot assessments by university representatives.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqData) }}
    />
  );
}
