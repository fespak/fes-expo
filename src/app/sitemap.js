import { expoEvent } from "@/data/expoData";

// Include registration routes backed by actual events, rather than city names.
export default function sitemap() {
    const baseUrl = "https://www.fesexpo.com";

    // Static pages
    const staticPages = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1,
        },
        {
            url: `${baseUrl}${expoEvent.registrationPath}`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.95,
        },
        {
            url: `${baseUrl}/register/study-work-around-the-globe`,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 0.9,
        },
    ];

    return staticPages;
}
