// JSON-LD Structured Data Component for FES Study Abroad EXPO 2026

export function OrganizationSchema() {
  const organizationData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FES Higher Education Consultants",
    alternateName: "FES Study Abroad Expo",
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
    name: `FES Study Abroad EXPO 2026 - ${event.city}`,
    description: `Attend the FES Study Abroad EXPO 2026 in ${event.city} on ${event.date}. Meet 250+ university delegates, get 100% off application processing fees, and on-spot profile assessment. 11:00 AM – 5:00 PM with Free Entry.`,
    startDate: "2026-10-19T11:00:00+05:00",
    endDate: "2026-10-29T17:00:00+05:00",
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
    image: "https://www.fesexpo.com/fes-study-abroad-expo.jpg",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "PKR",
      availability: "https://schema.org/InStock",
      url: "https://www.fesexpo.com/register/study-abroad-expo-october-2026",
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
    name: "FES Study Abroad EXPO 2026",
    alternateName: "FES Expo",
    url: "https://www.fesexpo.com",
    description:
      "Official website for FES Study Abroad EXPO 2026. Free entry education fair in Lahore, Islamabad, Rawalpindi, Peshawar, Attock, Mardan, Wah Cantt., and Abbottabad.",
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
        name: "What is FES Study Abroad EXPO 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "FES Study Abroad EXPO 2026 is Pakistan's premier higher education fair organized by FES Higher Education Consultants with 23 years of excellence. Students meet delegates from 250+ international universities from the UK, UAE, Canada, USA, Australia, Malaysia, France, Germany, Hungary, Ireland, Netherlands, Sweden, China, New Zealand, Türkiye, Vietnam, and Poland with 100% processing fee waiver.",
        },
      },
      {
        "@type": "Question",
        name: "Where and when is the FES Study Abroad Expo held?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Expo takes place from 19th to 29th October across 8 cities: Lahore (19th & 26th Oct), Islamabad (20th & 27th Oct), Rawalpindi (20th & 27th Oct), Peshawar (21st & 28th Oct), Attock (22nd Oct), Mardan (23rd Oct), Wah Cantt. (24th Oct), and Abbottabad (29th Oct) from 11:00 AM to 5:00 PM.",
        },
      },
      {
        "@type": "Question",
        name: "Is entry to the FES Study Abroad Expo free?",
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
