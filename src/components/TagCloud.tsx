import { TagCloud as ReactTagCloud } from 'react-tagcloud';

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
        
        <div className="mt-4">
          <ReactTagCloud
            minSize={12}
            maxSize={32}
            tags={tags.map((t) => ({ value: t.name, count: t.count }))}
            onClick={(tag: any) => onSelectTag(selectedTag === tag.value ? null : tag.value)}
            className="text-center flex flex-wrap justify-center items-center gap-2"
            renderer={(tag: any, size: number) => {
              const isActive = selectedTag === tag.value;
              return (
                <button
                  key={tag.value}
                  style={{ fontSize: `${size}px` }}
                  className={`font-medium px-3 py-1.5 rounded-full transition-all duration-300 border flex-shrink-0 cursor-pointer ${
                    isActive
                      ? "bg-brand-cyan text-slate-950 font-bold border-transparent scale-110 shadow-[0_0_15px_rgba(45,212,191,0.5)]"
                      : "border-white/10 bg-slate-950/40 text-slate-300 hover:text-white hover:border-brand-cyan/50 hover:bg-slate-900"
                  }`}
                >
                  {tag.value}
                </button>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
}
