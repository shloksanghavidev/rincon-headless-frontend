import { BlogPost } from "@/data/posts";
import Image from "next/image";

interface BlogCardProps {
  post: BlogPost;
  onTagClick?: (tag: string) => void;
}

export default function BlogCard({ post, onTagClick }: BlogCardProps) {
  const { title, excerpt, coverImage, date, tags, author, readTime } = post;

  return (
    <article className="glass glass-hover flex flex-col overflow-hidden rounded-2xl h-full group">
      {/* Cover Image Container */}
      <div className="relative aspect-video w-full overflow-hidden border-b border-white/5 bg-slate-950">
        <Image
          src={coverImage}
          alt={title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent opacity-60"></div>
        
        {/* Floating Read Time Badge */}
        <span className="absolute bottom-3 right-3 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-semibold text-slate-300 backdrop-blur-sm border border-white/5">
          {readTime}
        </span>
      </div>

      {/* Content Container */}
      <div className="flex flex-1 flex-col p-6">
        {/* Date and Tags */}
        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400 mb-3">
          <time dateTime={date} className="font-medium">{date}</time>
          <span className="text-white/20">&bull;</span>
          <div className="flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <button
                key={tag}
                onClick={(e) => {
                  e.stopPropagation();
                  onTagClick?.(tag);
                }}
                className="text-[10px] font-bold tracking-wider uppercase bg-brand-purple/10 text-brand-purple hover:bg-brand-purple/20 hover:text-white rounded px-2 py-0.5 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Title */}
        <h3 className="font-display text-lg font-bold leading-tight text-white mb-2 group-hover:text-brand-cyan transition-colors line-clamp-2">
          {title}
        </h3>

        {/* Excerpt */}
        <p className="text-sm text-slate-400 leading-relaxed mb-6 line-clamp-3">
          {excerpt}
        </p>

        {/* Author Footer */}
        <div className="flex items-center gap-3 mt-auto pt-4 border-t border-white/5">
          <div className="relative h-8 w-8 rounded-full overflow-hidden border border-white/10 bg-slate-900">
            <Image
              src={author.avatar}
              alt={author.name}
              fill
              sizes="32px"
              className="object-cover"
            />
          </div>
          <div>
            <p className="text-xs font-semibold text-white">{author.name}</p>
            <p className="text-[10px] text-slate-500">Author</p>
          </div>
        </div>
      </div>
    </article>
  );
}
