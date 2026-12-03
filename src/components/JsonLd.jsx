import { expoEvent, expoSchedule } from "@/data/expoData";

export function OrganizationSchema() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FES Higher Education Consultants",
    alternateName: expoEvent.name,
    url: "https://www.fesexpo.com",
    logo: "https://www.fesexpo.com/images/logo.png",
    description:
      "Pakistan's premier education consultancy with 23 years of excellence providing study abroad guidance for UK, UAE, Canada, USA, Australia, Malaysia, France, Germany, Hungary, Ireland, Netherlands, Sweden, China, New Zealand, Türkiye, Vietnam, and Poland.",
    address: {
      "@type": "PostalAddress",
      addressCountry: "PK",
      addressLocality: "Lahore",
    },
    sameAs: [
      "https://www.facebook.com/fespak1/",
      "https://www.instagram.com/fespakistan/",
      "https://www.linkedin.com/company/fesconsultants",
      "https://www.youtube.com/channel/UCdfCutaMB7I51qb6t7gmoJw",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+923418454888",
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
  const eventsData = (events || []).map((event) => ({
    "@context": "https://schema.org",
    "@type": "EducationEvent",
    name: `${expoEvent.name} - ${event.city}`,
    description: `Attend ${expoEvent.name} in ${event.city} on ${event.date} at the FES office. Expert study abroad counselling, scholarship guidance and free entry. ${expoEvent.time}.`,
    startDate: `${event.isoDate}T11:00:00+05:00`,
    endDate: `${event.isoDate}T17:00:00+05:00`,
    url: `https://www.fesexpo.com${expoEvent.registrationPath}`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: event.location,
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
      url: "https://www.fespak.com",
    },
    image: `https://www.fesexpo.com${expoEvent.image.url}`,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      url: `https://www.fesexpo.com${expoEvent.registrationPath}`,
    },
    isAccessibleForFree: true,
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
    name: expoEvent.name,
    alternateName: "FES Expo",
    url: "https://www.fesexpo.com",
    description: expoEvent.description,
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

export function FAQSchema() {
  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: `What is ${expoEvent.name}?`,
        acceptedAnswer: {
          "@type": "Answer",
          text: expoEvent.description,
        },
      },
      {
        "@type": "Question",
        name: "Where and when is the FES In-House Expo held?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `The expo takes place from ${expoEvent.dateRange} across ${expoSchedule.length} cities: ${expoSchedule.map(event => `${event.city} (${event.date})`).join(", ")}. All sessions are at FES offices from ${expoEvent.time}.`,
        },
      },
      {
        "@type": "Question",
        name: "Is entry to the FES In-House Expo free?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, entry to the Expo is 100% FREE for all students and parents. Pre-registering online provides fast-track access.",
        },
      },
      {
        "@type": "Question",
        name: "What is the helpline number for the Expo?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Students can call or WhatsApp the official helpline at 0341-8454888 or visit www.fespak.com.",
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
