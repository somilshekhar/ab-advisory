"use client";
import { useState, useMemo } from "react";
import Link from "next/link";
import { BLOG_CATEGORIES } from "../data/blogPosts";

export default function BlogSection({ posts }) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;
      const matchesSearch =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  return (
    <section className="w-full bg-white py-16 lg:py-24 px-6 md:px-12 lg:px-20">
      <div className="max-w-[1440px] mx-auto flex flex-col">
        {/* Section Header + Search */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-playfair text-[2.2rem] md:text-[2.8rem] font-bold text-brand-primary leading-tight">
              Latest Articles &amp; Guides
            </h2>
            <p className="mt-3 text-[1.05rem] md:text-[1.15rem] text-gray-700 max-w-2xl">
              Actionable analysis for multinational CFOs, tax directors, founders, and partner CA firms.
            </p>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topics, e.g. Pillar Two, UAE..."
              aria-label="Search blog articles"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 text-[14.5px] text-gray-800 placeholder-gray-400 focus:outline-none focus:border-brand-primary focus:ring-1 focus:ring-brand-primary transition-colors"
            />
            <svg
              className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-4.35-4.35m1.85-5.15a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap gap-2.5 mb-12">
          {BLOG_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-[13.5px] font-semibold transition-all cursor-pointer ${
                  isActive
                    ? "bg-brand-primary text-white shadow-sm"
                    : "bg-brand-surface text-brand-primary hover:bg-brand-primary/10"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Posts Grid */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredPosts.map((post) => (
              <article
                key={post.slug}
                className="flex flex-col bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
              >
                {/* Top Accent Strip */}
                <div className="h-2 w-full bg-brand-primary group-hover:bg-brand-accent transition-colors duration-300" />

                <div className="p-6 md:p-8 flex flex-col flex-1">
                  {/* Category & Meta */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="px-3 py-1 rounded-full bg-brand-surface text-brand-primary text-[12px] font-semibold">
                      {post.category}
                    </span>
                    <span className="text-gray-500 text-[12.5px] font-mono">
                      {post.date} · {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-[1.28rem] font-bold text-brand-primary leading-snug mb-3 group-hover:text-brand-badge transition-colors">
                    <Link href={`/blog/${post.slug}`} className="hover:underline">
                      {post.title}
                    </Link>
                  </h3>

                  {/* Excerpt */}
                  <p className="text-gray-700 text-[14.5px] leading-relaxed mb-6 flex-1">
                    {post.excerpt}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {post.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-0.5 rounded bg-gray-100 text-gray-700 text-[11.5px] font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Footer / Read More */}
                  <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className="text-[13px] text-gray-600 font-medium">
                      {post.author}
                    </span>
                    <Link
                      href={`/blog/${post.slug}`}
                      className="inline-flex items-center text-brand-primary font-semibold text-[14.5px] group-hover:text-brand-badge transition-colors"
                    >
                      Read article
                      <svg
                        className="ml-2 w-4 h-4 transform group-hover:translate-x-1 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M14 5l7 7m0 0l-7 7m7-7H3"
                        />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="w-full py-16 px-6 text-center bg-brand-surface/50 rounded-2xl border border-gray-200">
            <p className="text-[1.1rem] font-semibold text-brand-primary mb-2">
              No articles matched your filter
            </p>
            <p className="text-gray-600 text-[14.5px] mb-6">
              Try clearing your search or switching back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setSearchQuery("");
              }}
              className="px-5 py-2.5 rounded-lg bg-brand-primary text-white text-[14px] font-semibold hover:bg-brand-badge transition-colors cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
