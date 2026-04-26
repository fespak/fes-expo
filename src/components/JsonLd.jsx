// JSON-LD Structured Data Component for FES Study Abroad FEST
// This helps search engines understand the content better

export function OrganizationSchema() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FES Higher Education Consultants",
    alternateName: "FES Study Abroad FEST",
    url: "https://www.fesexpo.com",
    logo: "https://www.fesexpo.com/images/logo.png",
    description:
      "Pakistan's leading education consultancy providing study abroad guidance to UK, Australia, USA, Canada, UAE, Türkiye, Malaysia, Germany, New Zealand, Ireland and Singapore.",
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
    name: `FES Study Abroad FEST 2026 - ${event.city}`,
    description: `Join the FES Study Abroad FEST in ${event.city}. Meet university representatives, attend free IELTS masterclass, and get personalized counselling for studying in UK, USA, Australia, Canada and more.`,
    startDate: `2026-05-${event.date.split(" ")[0].replace(/\D/g, "").padStart(2, "0")}T11:00:00+05:00`,
    endDate: `2026-05-${event.date.split(" ")[0].replace(/\D/g, "").padStart(2, "0")}T17:00:00+05:00`,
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
    image: "https://www.fesexpo.com/images/hero2.jpg",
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
    name: "FES Study Abroad FEST 2026",
    alternateName: "FES FEST",
    url: "https://www.fesexpo.com",
    description:
      "Pakistan's premier study abroad education festival featuring universities from UK, Australia, USA, Canada, UAE, Türkiye, Malaysia, Germany, New Zealand, Ireland, Singapore and more.",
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
        name: "What is FES Study Abroad FEST 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FES Study Abroad FEST 2026 is Pakistan's premier international education festival where students can meet representatives from universities across UK, Australia, USA, Canada, UAE, Türkiye, Malaysia, Germany, New Zealand, Ireland and Singapore. The FEST features free IELTS masterclasses, scholarship guidance, and personalized counselling.",
        },
      },
      {
        "@type": "Question",
        name: "Where will the FES FEST be held in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The FES Study Abroad FEST 2026 will be held in 7 cities across Pakistan: Lahore (May 12), Gujranwala (May 13), Rawalpindi (May 14), Wah Cantt (May 16), Peshawar (May 18), Abbottabad (May 19), and Attock (May 20).",
        },
      },
      {
        "@type": "Question",
        name: "Is entry to FES FEST free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, entry to the FES Study Abroad FEST is completely free. Students can register online to secure their spot and gain access to all sessions including the free IELTS masterclass.",
        },
      },
      {
        "@type": "Question",
        name: "Which countries are represented at the FEST?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The FEST features universities from UK, Australia, United States, Canada, UAE, Türkiye, Malaysia, Germany, New Zealand, Ireland and Singapore.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Free IELTS Masterclass?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Free IELTS Masterclass is an intensive session held from 12:00 PM to 01:00 PM at all 7 cities during the FES Study Abroad FEST 2026. Conducted by British Council-certified instructors, it covers Listening, Reading, Writing, and Speaking strategies to help students achieve their target band scores.",
        },
      },
      {
        "@type": "Question",
        name: "What should I bring to the FEST?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Bring your academic records, transcripts, and any questions you have about studying abroad or the IELTS masterclass. This will help maximize your one-on-one sessions with university representatives.",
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
