import Link from "next/link";

export default function BlogHero({ featuredPost }) {
  return (
    <section className="w-full relative bg-brand-surface overflow-hidden pt-10 lg:pt-14 pb-14 lg:pb-20 px-4 sm:px-6 md:px-12 lg:px-20 flex flex-col justify-center">
      {/* Background Soft Light */}
      <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-white opacity-40 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

      <div className="max-w-[1440px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col">
          <span className="inline-flex items-center self-start px-3.5 py-1.5 rounded-full bg-brand-badge text-brand-text-green text-[12px] font-semibold tracking-wider uppercase mb-5">
            AB Advisory Journal
          </span>

          <h1 className="font-playfair text-[2.5rem] sm:text-[3rem] md:text-[3.8rem] lg:text-[4.2rem] font-bold text-brand-primary leading-[1.1] tracking-tight">
            Insights, Briefings &amp;<br />
            <span className="text-brand-accent">Regulatory</span> Perspectives
          </h1>

          <p className="mt-5 md:mt-6 text-[1.05rem] sm:text-[1.15rem] md:text-[1.3rem] text-gray-800 font-medium leading-relaxed max-w-2xl">
            Partner-led commentary on Global Transfer Pricing, OECD Pillar Two, cross-border structuring, and Pre-IPO readiness across Singapore, UAE, EU, UK, and India.
          </p>
        </div>

        {/* Right Content - Featured Briefing Card */}
        {featuredPost && (
          <div className="lg:col-span-5">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="block bg-brand-primary text-white rounded-2xl p-7 md:p-8 shadow-xl border border-brand-primary/20 hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-brand-accent text-brand-primary text-[12px] font-bold uppercase tracking-wide">
                  Featured Briefing
                </span>
                <span className="text-brand-text-green/80 text-[13px] font-mono">
                  {featuredPost.date} · {featuredPost.readTime}
                </span>
              </div>

              <h2 className="font-playfair text-[1.5rem] md:text-[1.75rem] font-bold leading-snug text-white mb-3 group-hover:text-brand-accent transition-colors">
                {featuredPost.title}
              </h2>

              <p className="text-brand-text-green/90 text-[14.5px] leading-relaxed mb-6 line-clamp-3">
                {featuredPost.excerpt}
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/15">
                <span className="text-[13.5px] font-medium text-brand-text-green">
                  By {featuredPost.author}
                </span>
                <span className="inline-flex items-center text-brand-accent font-semibold text-[14px]">
                  Read briefing
                  <svg
                    className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </span>
              </div>
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
