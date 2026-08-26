import { Link } from 'react-router-dom';
import { ChevronRight, Clock, User, Tag, BookOpen } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';

export function BlogView() {
  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-1 rounded-md mb-3">
            <span>Chambers Publications</span>
          </div>
          <h1 className="text-4xl font-bold text-slate-900 tracking-tight">
            Legal Insights & Procedural Guides
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            In-depth analysis of judicial precedents, statutory amendments, and practical legal strategies authored by our advocates.
          </p>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {BLOG_POSTS.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs hover:shadow-md transition-all overflow-hidden flex flex-col justify-between"
            >
              <div className="p-6 sm:p-8 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-100">
                    {post.category}
                  </span>
                  <div className="flex items-center space-x-1 text-xs text-slate-400">
                    <Clock size={12} />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <h2 className="text-xl font-bold text-slate-900 leading-snug hover:text-blue-900 transition-colors">
                  <Link to={`/blog/${post.id}`}>{post.title}</Link>
                </h2>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {post.tags.map((tag, idx) => (
                    <span key={idx} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="px-6 sm:px-8 py-4 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between text-xs">
                <div className="flex items-center space-x-1.5 text-slate-500">
                  <User size={13} />
                  <span>{post.author}</span>
                  <span>•</span>
                  <span>{post.date}</span>
                </div>

                <Link
                  to={`/blog/${post.id}`}
                  className="font-semibold text-slate-900 hover:text-blue-700 inline-flex items-center"
                >
                  <span>Read Article</span>
                  <ChevronRight size={14} className="ml-0.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
