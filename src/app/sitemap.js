// Dynamic sitemap generation for FES Study Abroad Expo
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
            url: `${baseUrl}/register/study-abroad-expo`,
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

    // City-specific registration pages (8 cities)
    const cities = [
        "lahore",
        "islamabad",
        "rawalpindi",
        "peshawar",
        "attock",
        "mardan",
        "wah-cantt",
        "abbottabad",
    ];
    const cityPages = cities.map((city) => ({
        url: `${baseUrl}/register/${city}`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
    }));

    return [...staticPages, ...cityPages];
}
