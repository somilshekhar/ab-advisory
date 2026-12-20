import Header from "../../components/Header";
import BlogHero from "../../components/BlogHero";
import BlogSection from "../../components/BlogSection";
import CTASection from "../../components/CTASection";
import Footer from "../../components/Footer";
import FadeIn from "../../components/FadeIn";
import { blogPosts } from "../../data/blogPosts";

const SITE_URL = "https://abadvisorygroup.in";
const PAGE_URL = `${SITE_URL}/blog`;

export const metadata = {
  title: "Blog & Insights | Global Transfer Pricing & Pre-IPO Advisory",
  description:
    "Partner-led insights on Global Transfer Pricing, OECD Pillar Two, UAE Corporate Tax, Singapore IRAS guidelines, APA strategy, and Pre-IPO readiness from AB Advisory Group.",
  keywords: [
    "transfer pricing blog",
    "global transfer pricing insights",
    "UAE corporate tax transfer pricing",
    "OECD Pillar Two BEPS 2.0",
    "Singapore IRAS transfer pricing",
    "pre-IPO readiness advisory",
    "advance pricing agreement APA",
    "white label transfer pricing CA firms",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "AB Advisory Group | Blog & Regulatory Insights",
    description:
      "Partner-led commentary on global transfer pricing, OECD Pillar Two, cross-border structuring, and pre-IPO readiness.",
    url: PAGE_URL,
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "AB Advisory Group — Blog & Regulatory Insights",
      },
    ],
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Blog",
  name: "AB Advisory Group Blog & Insights",
  description:
    "Partner-led commentary on Global Transfer Pricing, OECD Pillar Two, cross-border structuring, and Pre-IPO readiness.",
  url: PAGE_URL,
  publisher: {
    "@type": "Organization",
    name: "AB Advisory Group",
    url: SITE_URL,
  },
  blogPost: blogPosts.map((post) => ({
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: `${PAGE_URL}/${post.slug}`,
    author: {
      "@type": "Person",
      name: post.author,
    },
  })),
};

const blogBreadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: "Blog", item: PAGE_URL },
  ],
};

export default function BlogPage() {
  const featuredPost = blogPosts.find((post) => post.featured) || blogPosts[0];

  return (
    <main className="flex flex-col w-full relative bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogBreadcrumbSchema) }}
      />
      <Header />
      <FadeIn delay={0.1} className="w-full">
        <BlogHero featuredPost={featuredPost} />
      </FadeIn>
      <FadeIn>
        <BlogSection posts={blogPosts} />
      </FadeIn>
      <FadeIn>
        <CTASection />
      </FadeIn>
      <FadeIn>
        <Footer />
      </FadeIn>
    </main>
  );
}
