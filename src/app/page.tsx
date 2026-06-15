"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import { mockPosts } from "@/data/posts";
import BlogGrid from "@/components/BlogGrid";
import TagCloud from "@/components/TagCloud";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Compute unique tags and their counts
  const tagsWithCounts = useMemo(() => {
    const counts = new Map<string, number>();
    mockPosts.forEach((post) => {
      post.tags.forEach((tag) => {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, []);

  // Filter posts based on selected tag and search query
  const filteredPosts = useMemo(() => {
    return mockPosts.filter((post) => {
      const matchesTag = selectedTag ? post.tags.includes(selectedTag) : true;
      const matchesSearch = searchQuery
        ? post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
          post.content.toLowerCase().includes(searchQuery.toLowerCase())
        : true;
      return matchesTag && matchesSearch;
    });
  }, [selectedTag, searchQuery]);

  // Extract featured post when no filters are active
  const featuredPost = useMemo(() => {
    if (selectedTag || searchQuery) return null;
    return mockPosts.find((post) => post.featured) || null;
  }, [selectedTag, searchQuery]);

  // Exclude featured post from the main grid if it is displayed in the hero banner
  const displayPosts = useMemo(() => {
    if (featuredPost) {
      return filteredPosts.filter((post) => post.id !== featuredPost.id);
    }
    return filteredPosts;
  }, [filteredPosts, featuredPost]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedTag(null);
  };

  return (
    <div className="min-h-screen bg-[#070a13] relative overflow-hidden">
      {/* Decorative Gradient Background Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-brand-purple/10 rounded-full blur-[120px] -z-10 animate-pulse-slow"></div>
      <div className="absolute top-[20%] right-1/4 w-[400px] h-[400px] bg-brand-cyan/10 rounded-full blur-[100px] -z-10"></div>
      
      <div className="mx-auto max-w-7xl px-6 py-12 md:py-20">
        {/* Title Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-extrabold uppercase tracking-widest text-brand-cyan bg-brand-cyan/10 rounded-full px-4 py-1.5 border border-brand-cyan/20">
            Insights & Guides
          </span>
          <h1 className="font-display text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-none">
            Rincon <span className="text-gradient">Engineering</span> Blog
          </h1>
          <p className="text-base md:text-lg text-slate-400 font-medium max-w-xl mx-auto">
            Deep architectural analysis of high-performance headless websites, edge hosting, and modern user experiences.
          </p>
        </div>

        {/* Featured Post Banner */}
        {featuredPost && (
          <div className="mb-16">
            <h2 className="font-display text-xs font-extrabold text-slate-500 uppercase tracking-widest mb-4">
              Featured Article
            </h2>
            <div className="glass rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 border border-white/5 shadow-2xl relative group">
              {/* Image side */}
              <div className="lg:col-span-7 relative aspect-video lg:aspect-auto min-h-[300px] bg-slate-950 overflow-hidden">
                <Image
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-slate-950/70 via-transparent to-transparent opacity-80"></div>
              </div>
              
              {/* Content side */}
              <div className="lg:col-span-5 p-8 md:p-12 flex flex-col justify-center">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-4">
                  <time dateTime={featuredPost.date} className="font-medium">
                    {featuredPost.date}
                  </time>
                  <span>&bull;</span>
                  <span className="text-brand-cyan font-bold uppercase tracking-wider text-[10px]">
                    {featuredPost.readTime}
                  </span>
                </div>

                <h3 className="font-display text-2xl md:text-3xl font-extrabold text-white mb-4 leading-tight group-hover:text-brand-cyan transition-colors">
                  {featuredPost.title}
                </h3>

                <p className="text-sm md:text-base text-slate-400 leading-relaxed mb-8">
                  {featuredPost.excerpt}
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-white/5">
                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="relative h-10 w-10 rounded-full overflow-hidden border border-white/10 bg-slate-900">
                      <Image
                        src={featuredPost.author.avatar}
                        alt={featuredPost.author.name}
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white">
                        {featuredPost.author.name}
                      </p>
                      <p className="text-[10px] text-slate-500 font-medium">Principal Engineer</p>
                    </div>
                  </div>

                  {/* Read Article CTA */}
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-brand-purple group-hover:text-white transition-colors">
                    Read Article
                    <svg className="h-4 w-4 transform transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Grid & Sidebar Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Main Blog Listings */}
          <div className="lg:col-span-9 space-y-6 order-2 lg:order-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-display text-sm font-extrabold text-slate-500 uppercase tracking-widest">
                {selectedTag || searchQuery ? "Search Results" : "All Articles"}
              </h2>
              <span className="text-xs text-slate-500 font-medium">
                Showing {filteredPosts.length} {filteredPosts.length === 1 ? "article" : "articles"}
              </span>
            </div>
            
            <BlogGrid
              posts={displayPosts}
              onTagClick={setSelectedTag}
              onClearFilters={handleClearFilters}
            />
          </div>

          {/* Sidebar / Filter Cloud */}
          <aside className="lg:col-span-3 order-1 lg:order-2">
            <div className="sticky top-28">
              <TagCloud
                tags={tagsWithCounts}
                selectedTag={selectedTag}
                onSelectTag={setSelectedTag}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
              />
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
