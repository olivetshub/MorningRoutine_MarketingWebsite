import { Link } from 'react-router-dom';

const categoryColors = {
  Research: 'from-[#5C1F2E] to-[#C9350D]',
  Habits: 'from-gold to-ember',
  Wellness: 'from-[#1F5443] to-[#3E8368]',
  Product: 'from-[#241226] to-[#5C1F2E]',
};

function formatDate(iso) {
  return new Date(iso).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

export default function BlogCard({ post }) {
  const gradient = categoryColors[post.category] || 'from-gold to-ember';
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="reveal group flex flex-col rounded-3xl bg-white border border-ink/8 overflow-hidden shadow-card hover:shadow-lifted hover:-translate-y-1 transition-all duration-300"
    >
      <div className={`h-36 bg-gradient-to-br ${gradient} relative flex items-end p-5 overflow-hidden`}>
        {post.image && (
          <img
            src={post.image}
            alt=""
            loading="lazy"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        <span className="relative font-mono text-[11px] uppercase tracking-[0.06em] text-white/90 bg-white/15 px-2.5 py-1 rounded-full backdrop-blur-sm">
          {post.category}
        </span>
      </div>
      <div className="flex-1 flex flex-col p-6">
        <div className="flex items-center gap-2 font-mono text-[11px] text-ink-faint uppercase tracking-[0.05em] mb-3">
          <span>{formatDate(post.date)}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className="font-display font-bold text-[17px] leading-snug mb-2.5 group-hover:text-ember transition-colors">
          {post.title}
        </h3>
        <p className="text-[14px] text-ink-soft leading-relaxed mb-5 line-clamp-3">{post.excerpt}</p>
        <span className="mt-auto inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-ember">
          Read
          <svg viewBox="0 0 24 24" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </Link>
  );
}
