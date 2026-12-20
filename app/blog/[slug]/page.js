import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "../../../components/Header";
import CTASection from "../../../components/CTASection";
import Footer from "../../../components/Footer";
import FadeIn from "../../../components/FadeIn";
import { blogPosts, getPostBySlug } from "../../../data/blogPosts";

const SITE_URL = "https://abadvisorygroup.in";

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  const postUrl = `${SITE_URL}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.tags,
    alternates: {
      canonical: postUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: postUrl,
      type: "article",
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: post.title,
        },
      ],
    },
  };
}

export default async function BlogPostPage({ params }) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = blogPosts
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const postUrl = `${SITE_URL}/blog/${post.slug}`;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    url: postUrl,
    mainEntityOfPage: { "@type": "WebPage", "@id": postUrl },
    keywords: post.tags.join(", "),
    articleSection: post.category,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    author: {
      "@type": "Person",
      name: post.author,
      jobTitle: post.authorRole,
      url: "https://www.linkedin.com/in/abhiishhek-bhavsar/",
    },
    publisher: {
      "@type": "Organization",
      name: "AB Advisory Group",
      url: SITE_URL,
      logo: { "@type": "ImageObject", url: `${SITE_URL}/logo.png` },
    },
    image: `${SITE_URL}/og-image.png`,
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: postUrl },
    ],
  };

  return (
    <main className="flex flex-col w-full relative bg-white min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <Header />

      {/* Article Hero */}
      <FadeIn delay={0.1}>
        <section className="w-full relative bg-brand-surface overflow-hidden pt-10 lg:pt-14 pb-12 lg:pb-16 px-6 md:px-12 lg:px-20 border-b border-gray-200/70">
          <div className="max-w-4xl mx-auto flex flex-col">
            <Link
              href="/blog"
              className="inline-flex items-center text-brand-primary font-semibold text-[14px] hover:underline mb-6 self-start group"
            >
              <svg
                className="mr-2 w-4 h-4 transform group-hover:-translate-x-1 transition-transform"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to all articles
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="px-3.5 py-1 rounded-full bg-brand-badge text-brand-text-green text-[12px] font-semibold uppercase tracking-wide">
                {post.category}
              </span>
              <span className="text-gray-600 text-[13.5px] font-mono">
                {post.date} · {post.readTime}
              </span>
            </div>

            <h1 className="font-playfair text-[2.2rem] sm:text-[2.8rem] md:text-[3.3rem] font-bold text-brand-primary leading-[1.15] tracking-tight mb-6">
              {post.title}
            </h1>

            <p className="text-[1.1rem] md:text-[1.25rem] text-gray-800 font-medium leading-relaxed mb-8">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-brand-primary/15">
              <div>
                <p className="text-[15px] font-bold text-brand-primary">
                  {post.author}
                </p>
                <p className="text-[13px] text-gray-600">{post.authorRole}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-md bg-white border border-gray-200 text-gray-700 text-[12px] font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Article Body */}
      <FadeIn>
        <article className="w-full bg-white py-14 lg:py-20 px-6 md:px-12 lg:px-20">
          <div className="max-w-3xl mx-auto space-y-10">
            {post.keyTakeaway && (
              <div className="bg-brand-surface border-l-4 border-brand-accent rounded-r-xl p-5 md:p-6">
                <p className="text-[12px] font-bold uppercase tracking-wider text-brand-primary mb-1.5">
                  Key Takeaway
                </p>
                <p className="text-[15.5px] md:text-[16px] text-gray-800 leading-relaxed font-medium">
                  {post.keyTakeaway}
                </p>
              </div>
            )}

            {post.sections.map((section, idx) => (
              <section key={idx} className="space-y-4">
                <h2 className="font-playfair text-[1.6rem] md:text-[1.9rem] font-bold text-brand-primary leading-snug">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[16px] md:text-[17px] text-gray-800 leading-[1.8]"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}

            {post.sources && post.sources.length > 0 && (
              <div className="border-t border-gray-200 pt-8 mt-10">
                <h2 className="font-playfair text-[1.25rem] font-bold text-brand-primary mb-3">
                  Regulatory Sources &amp; References
                </h2>
                <ul className="space-y-2 text-[14.5px] text-gray-700 list-disc pl-5">
                  {post.sources.map((source) => (
                    <li key={source.url}>
                      <a
                        href={source.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-brand-primary hover:underline font-medium"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </article>
      </FadeIn>

      {/* Related Articles */}
      <FadeIn>
        <section className="w-full bg-brand-surface/50 py-14 lg:py-20 px-6 md:px-12 lg:px-20 border-t border-gray-200">
          <div className="max-w-[1440px] mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-playfair text-[1.8rem] md:text-[2.2rem] font-bold text-brand-primary">
                More from AB Advisory
              </h2>
              <Link
                href="/blog"
                className="text-brand-primary font-semibold text-[14.5px] hover:underline"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {relatedPosts.map((related) => (
                <Link
                  key={related.slug}
                  href={`/blog/${related.slug}`}
                  className="flex flex-col bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 group"
                >
                  <span className="self-start px-3 py-1 rounded-full bg-brand-surface text-brand-primary text-[12px] font-semibold mb-4">
                    {related.category}
                  </span>
                  <h3 className="text-[1.15rem] font-bold text-brand-primary leading-snug mb-3 group-hover:text-brand-badge">
                    {related.title}
                  </h3>
                  <p className="text-gray-600 text-[14px] leading-relaxed mb-4 flex-1 line-clamp-3">
                    {related.excerpt}
                  </p>
                  <span className="text-brand-primary font-semibold text-[13.5px]">
                    Read article →
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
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
