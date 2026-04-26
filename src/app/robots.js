// Robots.txt configuration for FES Study Abroad FEST
export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/api/", "/_next/", "/private/"],
            },
        ],
        sitemap: "https://www.fesexpo.com/sitemap.xml",
        host: "https://www.fesexpo.com",
    };
}
