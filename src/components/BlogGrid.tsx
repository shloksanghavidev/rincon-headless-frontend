import { BlogPost } from "@/data/posts";
import BlogCard from "./BlogCard";

interface BlogGridProps {
  posts: BlogPost[];
  onTagClick: (tag: string) => void;
  onClearFilters: () => void;
}

export default function BlogGrid({ posts, onTagClick, onClearFilters }: BlogGridProps) {
  if (posts.length === 0) {
    return (
      <div className="glass rounded-2xl p-12 text-center max-w-xl mx-auto space-y-6 animate-pulse-slow">
        <div className="h-12 w-12 rounded-full bg-slate-900 border border-white/5 flex items-center justify-center mx-auto text-slate-500">
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <div>
          <h3 className="font-display text-lg font-bold text-white mb-2">No Articles Found</h3>
          <p className="text-sm text-slate-400">
            {"We couldn't find any articles matching your search query or tag selection. Try clearing your filters or tweaking your keywords."}
          </p>
        </div>
        <button
          onClick={onClearFilters}
          className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-brand-cyan to-brand-purple text-slate-950 font-bold px-6 py-2.5 text-xs hover:opacity-90 transition-opacity"
        >
          Reset All Filters
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {posts.map((post) => (
        <div key={post.id} className="transition-all duration-300">
          <BlogCard post={post} onTagClick={onTagClick} />
        </div>
      ))}
    </div>
  );
}
