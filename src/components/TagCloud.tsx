interface TagCloudProps {
  tags: { name: string; count: number }[];
  selectedTag: string | null;
  onSelectTag: (tag: string | null) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function TagCloud({
  tags,
  selectedTag,
  onSelectTag,
  searchQuery,
  onSearchChange,
}: TagCloudProps) {
  return (
    <div className="glass p-6 rounded-2xl space-y-6">
      {/* Search Input */}
      <div>
        <h4 className="font-display text-sm font-semibold text-white mb-3 tracking-wide">
          Search Articles
        </h4>
        <div className="relative group">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Type keyword..."
            className="w-full rounded-xl border border-white/10 bg-slate-950/50 px-4 py-3 pl-10 text-sm text-white placeholder-slate-500 focus:border-brand-cyan focus:outline-none focus:ring-1 focus:ring-brand-cyan transition-all duration-300"
          />
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-500 group-focus-within:text-brand-cyan transition-colors">
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
          </div>
          {searchQuery && (
            <button
              onClick={() => onSearchChange("")}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-500 hover:text-white"
              aria-label="Clear Search"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Tag List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h4 className="font-display text-sm font-semibold text-white tracking-wide">
            Filter by Tags
          </h4>
          {selectedTag && (
            <button
              onClick={() => onSelectTag(null)}
              className="text-xs font-semibold text-brand-cyan hover:text-white transition-colors"
            >
              Clear Filter
            </button>
          )}
        </div>
        
        <div className="flex flex-wrap gap-2">
          {/* "All" Tag */}
          <button
            onClick={() => onSelectTag(null)}
            className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 border ${
              selectedTag === null
                ? "bg-gradient-to-r from-brand-cyan to-brand-purple text-slate-950 font-bold border-transparent"
                : "border-white/5 bg-slate-950/40 text-slate-400 hover:text-white hover:border-white/10"
            }`}
          >
            All Posts
          </button>

          {/* Individual Tags */}
          {tags.map(({ name, count }) => {
            const isActive = selectedTag === name;
            return (
              <button
                key={name}
                onClick={() => onSelectTag(isActive ? null : name)}
                className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-all duration-200 border flex items-center gap-1.5 ${
                  isActive
                    ? "bg-brand-cyan text-slate-950 font-bold border-transparent"
                    : "border-white/5 bg-slate-950/40 text-slate-400 hover:text-white hover:border-white/10"
                }`}
              >
                <span>{name}</span>
                <span
                  className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    isActive ? "bg-slate-950/20 text-slate-950" : "bg-white/5 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
