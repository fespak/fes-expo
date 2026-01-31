// JSON-LD Structured Data Component for FES Study Abroad Expo
// This helps search engines understand the content better

export function OrganizationSchema() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FES Consultants",
    alternateName: "FES Study Abroad Expo",
    url: "https://fesexpo.com",
    logo: "https://fesexpo.com/images/logo.png",
    description:
      "Pakistan's leading education consultancy providing study abroad guidance to UK, Australia, USA, Canada, Ireland, Netherlands, Germany, Türkiye, UAE, Hungary, Indonesia, Malaysia, and France.",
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
    name: `FES Study Abroad Expo 2026 - ${event.city}`,
    description: `Join the FES Study Abroad Expo in ${event.city}. Meet 250+ university representatives, attend free IELTS masterclass, and get personalized counselling for studying in UK, USA, Australia, Canada and more.`,
    startDate: `2026-02-${event.date.split(" ")[0].replace(/\D/g, "").padStart(2, "0")}T11:00:00+05:00`,
    endDate: `2026-02-${event.date.split(" ")[0].replace(/\D/g, "").padStart(2, "0")}T17:00:00+05:00`,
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
      name: "FES Consultants",
      url: "https://fesconsultants.com",
    },
    image: "https://fesexpo.com/images/hero.jpg",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      url: `https://fesexpo.com/register/${event.city.toLowerCase()}`,
    },
    performer: {
      "@type": "Organization",
      name: "International University Representatives",
    },
    isAccessibleForFree: true,
    audience: {
      "@type": "Audience",
      audienceType: "Students seeking international education opportunities",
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
    name: "FES Study Abroad Expo 2026",
    alternateName: "FES Expo",
    url: "https://fesexpo.com",
    description:
      "Pakistan's premier study abroad education expo featuring 250+ universities from UK, Australia, USA, Canada, Ireland, Netherlands, Germany, Türkiye, UAE, Hungary, Indonesia, Malaysia, France and more.",
    publisher: {
      "@type": "Organization",
      name: "FES Consultants",
      logo: {
        "@type": "ImageObject",
        url: "https://fesexpo.com/images/logo.png",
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
        name: "What is FES Study Abroad Expo 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FES Study Abroad Expo 2026 is Pakistan's premier international education expo where students can meet representatives from 250+ universities across UK, Australia, USA, Canada, Ireland, Netherlands, Germany, Türkiye, UAE, Hungary, Indonesia, Malaysia, and France. The expo features free IELTS masterclasses, scholarship guidance, and personalized counselling.",
        },
      },
      {
        "@type": "Question",
        name: "Where will the FES Expo be held in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The FES Study Abroad Expo 2026 will be held in four cities across Pakistan: Peshawar (February 10), Rawalpindi (February 12), Gujranwala (February 14), and Lahore (February 16).",
        },
      },
      {
        "@type": "Question",
        name: "Is entry to FES Expo free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, entry to the FES Study Abroad Expo is completely free. Students can register online to secure their spot and gain access to all sessions including the free IELTS masterclass.",
        },
      },
      {
        "@type": "Question",
        name: "Which countries are represented at the expo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The expo features universities from UK, Australia, United States, Canada, Ireland, Netherlands, Germany, Türkiye, UAE, Hungary, Indonesia, Malaysia, and France.",
        },
      },
      {
        "@type": "Question",
        name: "What should I bring to the expo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bring your academic records, transcripts, and any questions you have about studying abroad. This will help maximize your one-on-one sessions with university representatives.",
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
