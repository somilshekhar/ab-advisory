export default function robots() {
  const disallowed = ["/api/", "/_next/", "/favicon.ico", "/tools/"];

  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: disallowed },
      { userAgent: "PerplexityBot", allow: "/", disallow: disallowed },
      { userAgent: "GPTBot", allow: "/", disallow: disallowed },
      { userAgent: "ChatGPT-User", allow: "/", disallow: disallowed },
      { userAgent: "ClaudeBot", allow: "/", disallow: disallowed },
      { userAgent: "Google-Extended", allow: "/", disallow: disallowed },
      { userAgent: "Applebot-Extended", allow: "/", disallow: disallowed },
      { userAgent: "Bytespider", disallow: "/" },
    ],
    sitemap: "https://abadvisorygroup.in/sitemap.xml",
    host: "https://abadvisorygroup.in",
  };
}
