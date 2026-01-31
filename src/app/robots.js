// Robots.txt configuration for FES Study Abroad Expo
export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/_next/", "/private/"],
            },
        ],
        sitemap: "https://fesexpo.com/sitemap.xml",
        host: "https://fesexpo.com",
    };
}
