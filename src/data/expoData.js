// FES Study Abroad EXPO 2026 - Centralized Data

export const branchCoordinates = [
  {
    name: "Lahore",
    title: "FES Consultants Lahore",
    address: "Office # 31/2, Upper Ground, Mall of Lahore, 172 Tufail Rd, Cantt, Lahore",
    lat: 31.5292971,
    lng: 74.3787239,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Lahore/@31.5292971,74.3787239,17z/data=!3m1!4b1!4m6!3m5!1s0x3919050b86e39fff:0x7f76ba601286b706!8m2!3d31.5292971!4d74.3787239!16s%2Fg%2F11bxfydcq1",
  },
  {
    name: "Rawalpindi",
    title: "FES Consultants Rawalpindi - IELTS Center",
    address: "Office 104-104A, 1st Floor, Kohistan Tower, Mehfooz Shaheed Rd, Saddar, Rawalpindi",
    lat: 33.5982439,
    lng: 73.0459932,
    mapUrl: "https://maps.app.goo.gl/YQKTnbdx2RjUh73X8",
  },
  {
    name: "Gujranwala",
    title: "FES Consultants Gujranwala",
    address: "Building No 163, Mumtaz Market, near Storm Fiber Office, Civil Lines, Gujranwala",
    lat: 32.1808968,
    lng: 74.1845262,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Gujranwala/@32.1808968,74.1845262,17z/data=!3m1!4b1!4m6!3m5!1s0x391927f152f6898f:0xa18d0afeaf459d38!8m2!3d32.1808968!4d74.1845262!16s%2Fg%2F11y4n233st",
  },
  {
    name: "Wah Cantonment",
    title: "FES WAH",
    address: "Office 28-30, Al Kareem Arcade, Main GT Rd, opposite Kohistan Enclave, Wah Cantt",
    lat: 33.7701869,
    lng: 72.7218573,
    mapUrl: "https://www.google.com/maps/place/FES+WAH/@33.7701869,72.7218573,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfa76af80739f1:0x1ee016fa3ed2f0f8!8m2!3d33.7701869!4d72.7218573!16s%2Fg%2F11lz2mv70p",
  },
  {
    name: "Attock",
    title: "FES Consultants Attock",
    address: "G-2 Hall, Ground Floor, Z&K Business Centre, Kamra Rd, opposite Khushal Cash & Carry, Attock",
    lat: 33.810102,
    lng: 72.3615205,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Attock/@33.810102,72.3615205,17z/data=!3m1!4b1!4m6!3m5!1s0x38df19b28dbf2813:0xb99cecbe0b8ad0df!8m2!3d33.810102!4d72.3615205!16s%2Fg%2F11nb79y6xt",
  },
  {
    name: "Peshawar Dean's Trade Center",
    title: "FES Consultants Peshawar",
    address: "Office # LG 425-427, Dean's Trade center, near Zong Head Office, Peshawar Cantonment, Peshawar",
    lat: 34.0076449,
    lng: 71.5240344,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants/@34.0076449,71.5240344,17z/data=!3m1!4b1!4m6!3m5!1s0x38d91724a9592b9b:0x6dfd49e80bb69821!8m2!3d34.0076449!4d71.5240344!16s%2Fg%2F11n64pkvj9",
  },
  {
    name: "Abbottabad",
    title: "FES Consultants Abbottabad",
    address: "Ground Floor, Mehboob Tower, Mansehra Rd, near Bank AL Habib Supply, Abbottabad",
    lat: 34.1750552,
    lng: 73.2269472,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Abbottabad/@34.1750552,73.2269472,17z/data=!3m1!4b1!4m6!3m5!1s0x38de3107293362af:0xa1cff92db25a3518!8m2!3d34.1750552!4d73.2269472!16s%2Fg%2F11b6csp09k",
  },
  {
    name: "Mardan",
    title: "FES Consultants Mardan",
    address: "Office 4-6, 1st Floor, Mardan City Center, Qazi Bashir Ahmad Road, Mardan Cantt",
    lat: 34.1973123,
    lng: 72.0366106,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Mardan/@34.1973123,72.0366106,17z/data=!3m1!4b1!4m6!3m5!1s0x38decbfb74d6b6e1:0x171cb02a14cde54f!8m2!3d34.1973123!4d72.0366106!16s%2Fg%2F11qrkpn39d",
  },
];

export function getBranchMapUrl(cityName) {
  if (!cityName) return null;
  const lower = cityName.toLowerCase();
  if (lower.includes("lahore")) {
    return "https://www.google.com/maps/place/FES+Consultants+Lahore/@31.5292971,74.3787239,17z/data=!3m1!4b1!4m6!3m5!1s0x3919050b86e39fff:0x7f76ba601286b706!8m2!3d31.5292971!4d74.3787239!16s%2Fg%2F11bxfydcq1";
  }
  if (lower.includes("rawalpindi") || lower.includes("islamabad")) {
    return "https://maps.app.goo.gl/YQKTnbdx2RjUh73X8";
  }
  if (lower.includes("gujranwala")) {
    return "https://www.google.com/maps/place/FES+Consultants+Gujranwala/@32.1808968,74.1845262,17z/data=!3m1!4b1!4m6!3m5!1s0x391927f152f6898f:0xa18d0afeaf459d38!8m2!3d32.1808968!4d74.1845262!16s%2Fg%2F11y4n233st";
  }
  if (lower.includes("wah")) {
    return "https://www.google.com/maps/place/FES+WAH/@33.7701869,72.7218573,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfa76af80739f1:0x1ee016fa3ed2f0f8!8m2!3d33.7701869!4d72.7218573!16s%2Fg%2F11lz2mv70p";
  }
  if (lower.includes("attock")) {
    return "https://www.google.com/maps/place/FES+Consultants+Attock/@33.810102,72.3615205,17z/data=!3m1!4b1!4m6!3m5!1s0x38df19b28dbf2813:0xb99cecbe0b8ad0df!8m2!3d33.810102!4d72.3615205!16s%2Fg%2F11nb79y6xt";
  }
  if (lower.includes("peshawar")) {
    return "https://www.google.com/maps/place/FES+Consultants/@34.0076449,71.5240344,17z/data=!3m1!4b1!4m6!3m5!1s0x38d91724a9592b9b:0x6dfd49e80bb69821!8m2!3d34.0076449!4d71.5240344!16s%2Fg%2F11n64pkvj9";
  }
  if (lower.includes("abbottabad")) {
    return "https://www.google.com/maps/place/FES+Consultants+Abbottabad/@34.1750552,73.2269472,17z/data=!3m1!4b1!4m6!3m5!1s0x38de3107293362af:0xa1cff92db25a3518!8m2!3d34.1750552!4d73.2269472!16s%2Fg%2F11b6csp09k";
  }
  if (lower.includes("mardan")) {
    return "https://www.google.com/maps/place/FES+Consultants+Mardan/@34.1973123,72.0366106,17z/data=!3m1!4b1!4m6!3m5!1s0x38decbfb74d6b6e1:0x171cb02a14cde54f!8m2!3d34.1973123!4d72.0366106!16s%2Fg%2F11qrkpn39d";
  }
  return null;
}

export const expoSchedule = [
  {
    id: 1,
    city: "Lahore",
    location: "FES Office, Mall of Lahore, Cantt",
    date: "19th & 26th Oct",
    datesList: ["Sunday, 19th October", "Sunday, 26th October"],
    day: "Sundays",
    time: "11:00 AM – 5:00 PM",
    badge: "2 Specific Dates",
    isMultiDay: true,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Lahore/@31.5292971,74.3787239,17z/data=!3m1!4b1!4m6!3m5!1s0x3919050b86e39fff:0x7f76ba601286b706!8m2!3d31.5292971!4d74.3787239!16s%2Fg%2F11bxfydcq1",
  },
  {
    id: 2,
    city: "Islamabad",
    location: "FES Office, Kohistan Tower, Saddar (Serving Islamabad & Rawalpindi)",
    date: "20th & 27th Oct",
    datesList: ["Monday, 20th October", "Monday, 27th October"],
    day: "Mondays",
    time: "11:00 AM – 5:00 PM",
    badge: "2 Specific Dates",
    isMultiDay: true,
    mapUrl: "https://maps.app.goo.gl/YQKTnbdx2RjUh73X8",
  },
  {
    id: 3,
    city: "Rawalpindi",
    location: "FES Office, Kohistan Tower, Saddar, Rawalpindi",
    date: "20th & 27th Oct",
    datesList: ["Monday, 20th October", "Monday, 27th October"],
    day: "Mondays",
    time: "11:00 AM – 5:00 PM",
    badge: "2 Specific Dates",
    isMultiDay: true,
    mapUrl: "https://maps.app.goo.gl/YQKTnbdx2RjUh73X8",
  },
  {
    id: 4,
    city: "Gujranwala",
    location: "FES Office, Mumtaz Market, Civil Lines, Gujranwala",
    date: "19th – 29th Oct",
    datesList: ["Expo Consultation Days"],
    day: "Daily Sessions",
    time: "11:00 AM – 5:00 PM",
    badge: "Branch Session",
    isMultiDay: true,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Gujranwala/@32.1808968,74.1845262,17z/data=!3m1!4b1!4m6!3m5!1s0x391927f152f6898f:0xa18d0afeaf459d38!8m2!3d32.1808968!4d74.1845262!16s%2Fg%2F11y4n233st",
  },
  {
    id: 5,
    city: "Peshawar Dean's Trade Center",
    location: "FES Office, LG 425-427, Dean's Trade Center, Peshawar Cantt",
    date: "21st & 28th Oct",
    datesList: ["Tuesday, 21st October", "Tuesday, 28th October"],
    day: "Tuesdays",
    time: "11:00 AM – 5:00 PM",
    badge: "2 Specific Dates",
    isMultiDay: true,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants/@34.0076449,71.5240344,17z/data=!3m1!4b1!4m6!3m5!1s0x38d91724a9592b9b:0x6dfd49e80bb69821!8m2!3d34.0076449!4d71.5240344!16s%2Fg%2F11n64pkvj9",
  },
  {
    id: 6,
    city: "Attock",
    location: "FES Office, Z&K Business Centre, Kamra Road, Attock",
    date: "22nd Oct",
    datesList: ["Wednesday, 22nd October"],
    day: "Wednesday",
    time: "11:00 AM – 5:00 PM",
    badge: "Single Day Session",
    isMultiDay: false,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Attock/@33.810102,72.3615205,17z/data=!3m1!4b1!4m6!3m5!1s0x38df19b28dbf2813:0xb99cecbe0b8ad0df!8m2!3d33.810102!4d72.3615205!16s%2Fg%2F11nb79y6xt",
  },
  {
    id: 7,
    city: "Mardan",
    location: "FES Office, Mardan City Center, Qazi Bashir Ahmad Rd, Mardan Cantt",
    date: "23rd Oct",
    datesList: ["Thursday, 23rd October"],
    day: "Thursday",
    time: "11:00 AM – 5:00 PM",
    badge: "Single Day Session",
    isMultiDay: false,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Mardan/@34.1973123,72.0366106,17z/data=!3m1!4b1!4m6!3m5!1s0x38decbfb74d6b6e1:0x171cb02a14cde54f!8m2!3d34.1973123!4d72.0366106!16s%2Fg%2F11qrkpn39d",
  },
  {
    id: 8,
    city: "Wah Cantonment",
    location: "FES Office, Al Kareem Arcade, Main GT Road, Wah Cantt",
    date: "24th Oct",
    datesList: ["Friday, 24th October"],
    day: "Friday",
    time: "11:00 AM – 5:00 PM",
    badge: "Single Day Session",
    isMultiDay: false,
    mapUrl: "https://www.google.com/maps/place/FES+WAH/@33.7701869,72.7218573,17z/data=!3m1!4b1!4m6!3m5!1s0x38dfa76af80739f1:0x1ee016fa3ed2f0f8!8m2!3d33.7701869!4d72.7218573!16s%2Fg%2F11lz2mv70p",
  },
  {
    id: 9,
    city: "Abbottabad",
    location: "FES Office, Mehboob Tower, Mansehra Road, Supply, Abbottabad",
    date: "29th Oct",
    datesList: ["Wednesday, 29th October"],
    day: "Wednesday",
    time: "11:00 AM – 5:00 PM",
    badge: "Single Day Session",
    isMultiDay: false,
    mapUrl: "https://www.google.com/maps/place/FES+Consultants+Abbottabad/@34.1750552,73.2269472,17z/data=!3m1!4b1!4m6!3m5!1s0x38de3107293362af:0xa1cff92db25a3518!8m2!3d34.1750552!4d73.2269472!16s%2Fg%2F11b6csp09k",
  },
];

export const expoStats = [
  { label: "Years of Excellence", value: "23+" },
  { label: "Partner Universities", value: "250+" },
  { label: "Key Cities", value: "8" },
  { label: "Processing Fee", value: "100% OFF" },
];

export const contactInfo = {
  phone: "0341-8454888",
  phoneDisplay: "0341-8454888",
  phoneIntl: "+923418454888",
  website: "www.fespak.com",
  email: "info@fespak.com",
  timings: "11:00 AM – 5:00 PM",
  entry: "FREE Entry",
  tagline: "We Engineer Your Future",
  experienceBadge: "23 Years of Excellence",
};

export const whyAttendReasons = [
  {
    id: 1,
    iconName: "FaCompass",
    title: "One-on-One Counselling",
    text: "Personalized guidance based on your academic background, profile strengths, and global career ambitions.",
  },
  {
    id: 2,
    iconName: "FaGift",
    title: "100% Processing Fee Waiver",
    text: "Get 100% off your application processing fees for all participating universities at the expo.",
  },
  {
    id: 3,
    iconName: "FaGraduationCap",
    title: "Exclusive Scholarships",
    text: "Unlock merit-based and regional scholarship opportunities worth thousands of dollars/pounds/euros.",
  },
  {
    id: 4,
    iconName: "FaHandshake",
    title: "Direct University Interaction",
    text: "Meet official university delegates from UK, UAE, Canada, USA, Australia, Malaysia, France, Germany, Hungary, Ireland, Netherlands, Sweden, China, New Zealand, Türkiye, Vietnam & Poland.",
  },
  {
    id: 5,
    iconName: "FaPassport",
    title: "Visa & Post-Study Work Guidance",
    text: "Learn about country-wise student visa policies, part-time work rights, and post-graduation stay-back options.",
  },
  {
    id: 6,
    iconName: "FaClipboardCheck",
    title: "Spot Admissions & Assessment",
    text: "Bring your academic documents for immediate profile evaluation, conditional offers, and course shortlisting.",
  },
];

export const bonusTips = [
  {
    id: 1,
    iconName: "FaClipboardList",
    title: "Register Online Early",
    description: "Expo entry is completely FREE, but pre-registration ensures fast-track priority entry at the venue.",
  },
  {
    id: 2,
    iconName: "FaFolderOpen",
    title: "Bring Academic Documents",
    description: "Carry original and photocopies of transcripts, certificates, CV, and English test scores (if available) for instant assessment.",
  },
  {
    id: 3,
    iconName: "FaAward",
    title: "Shortlist Countries in Advance",
    description: "Explore your preferred courses and destinations before arriving so you can ask targeted questions to delegates.",
  },
];

// Mention only these countries: UK | UAE | Canada | USA | Australia | Malaysia | France | Germany | Hungary | Ireland | Netherlands | Sweden | China | New Zealand | Türkiye | Vietnam | Poland
export const studyDestinations = [
  { name: "UK", code: "GB" },
  { name: "UAE", code: "AE" },
  { name: "Canada", code: "CA" },
  { name: "USA", code: "US" },
  { name: "Australia", code: "AU" },
  { name: "Malaysia", code: "MY" },
  { name: "France", code: "FR" },
  { name: "Germany", code: "DE" },
  { name: "Hungary", code: "HU" },
  { name: "Ireland", code: "IE" },
  { name: "Netherlands", code: "NL" },
  { name: "Sweden", code: "SE" },
  { name: "China", code: "CN" },
  { name: "New Zealand", code: "NZ" },
  { name: "Türkiye", code: "TR" },
  { name: "Vietnam", code: "VN" },
  { name: "Poland", code: "PL" },
];

export const heroContent = {
  cursive: "Study Abroad",
  titleMain: "EXPO",
  tagline: "We Engineer Your Future",
  experienceBadge: "23 Years of Excellence",
  dateRangeText: "19th – 29th October • 8 Key Cities Across Pakistan",
  description: "Join Pakistan's premier Study Abroad Expo presented by FES Higher Education Consultants. Meet official delegates from 250+ top global universities, get 100% off processing fee, and secure on-spot assessment.",
  timing: "11:00 AM – 5:00 PM | FREE Entry",
  cta: "Register for Free",
  ctaSecondary: "View Cities & Dates",
};

export const aboutContent = {
  badge: "About FES Study Abroad Expo",
  title: "Empowering Pakistani Students Towards Global Academic Excellence",
  tagline: "23 Years of Dedicated Guidance & Thousands of Successful Global Alumni",
  paragraphs: [
    "FES Higher Education Consultants brings you the Study Abroad Expo — Pakistan's hallmark international education event uniting ambitious students with leading universities from around the globe.",
    "Across 8 prominent cities (Lahore, Islamabad, Rawalpindi, Peshawar, Attock, Mardan, Wah Cantt., and Abbottabad), our expert counselors and official university delegates will guide you through courses, admissions, scholarships, and visa processes with complete transparency.",
    "Enjoy 100% waiver on application processing fees and personalized one-on-one evaluations to turn your dreams of studying in the UK, UAE, Canada, USA, Australia, Malaysia, France, Germany, Hungary, Ireland, Netherlands, Sweden, China, New Zealand, Türkiye, Vietnam, or Poland into reality.",
  ],
};

export const closingContent = {
  badge: "Don't Miss Out",
  title: "Your Global Journey Starts Here",
  subtitle: "100% Free Entry • Free Expert Counselling • 100% Off Processing Fee",
  description: "Mark your calendars and join us at your nearest FES office across Lahore, Rawalpindi, Gujranwala, Wah Cantonment, Attock, Peshawar, Abbottabad, or Mardan. Take the definitive step toward world-class higher education today!",
  phone: "0341-8454888",
  website: "www.fespak.com",
};
