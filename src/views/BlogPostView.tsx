import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar, Tag, ChevronRight, Scale, ShieldCheck } from 'lucide-react';
import { BLOG_POSTS } from '../data/blogPosts';

export function BlogPostView() {
  const { id } = useParams<{ id: string }>();
  const post = BLOG_POSTS.find(p => p.id === id);

  if (!post) {
    return (
      <div className="py-20 bg-slate-50 flex-grow flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold text-slate-900">Article Not Found</h1>
          <p className="text-xs text-slate-600">The legal analysis article you requested does not exist or has moved.</p>
          <Link
            to="/blog"
            className="inline-flex items-center text-xs font-semibold px-4 py-2.5 bg-slate-900 text-white rounded-lg hover:bg-slate-800 transition-colors"
          >
            <ArrowLeft size={14} className="mr-1.5" />
            <span>Return to Publications</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 bg-slate-50 flex-grow">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Back Link */}
        <Link
          to="/blog"
          className="inline-flex items-center text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft size={14} className="mr-1" />
          <span>Back to Legal Insights</span>
        </Link>

        {/* Article Container */}
        <article className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-10 lg:p-12 space-y-6">
          <div className="space-y-3 pb-6 border-b border-slate-100">
            <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800 border border-blue-100 inline-block">
              {post.category}
            </span>

            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 font-medium pt-1">
              <span className="flex items-center space-x-1">
                <User size={13} />
                <span>{post.author}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Calendar size={13} />
                <span>{post.date}</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Clock size={13} />
                <span>{post.readTime}</span>
              </span>
            </div>
          </div>

          {/* Body Content */}
          <div className="space-y-5 text-sm text-slate-700 leading-relaxed">
            {post.content.map((paragraph, idx) => (
              <p key={idx} className="leading-relaxed">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Tags */}
          <div className="pt-6 border-t border-slate-100 space-y-2">
            <span className="text-xs font-semibold text-slate-900 block">Related Topics:</span>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag, idx) => (
                <span key={idx} className="text-xs bg-slate-100 text-slate-700 px-3 py-1 rounded-full font-medium">
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Post Bottom CTA */}
          <div className="mt-8 p-6 bg-slate-900 text-white rounded-xl space-y-3 text-center">
            <Scale size={24} className="mx-auto text-blue-400" />
            <h3 className="font-bold text-base">Facing an Issue Under {post.category}?</h3>
            <p className="text-xs text-slate-300 max-w-md mx-auto">
              Schedule a 45-minute confidential strategy session to review your notices and establish a clear roadmap.
            </p>
            <div className="pt-1">
              <Link
                to="/dashboard"
                className="inline-flex items-center space-x-1.5 px-5 py-2.5 bg-white text-slate-900 text-xs font-semibold rounded-lg hover:bg-slate-100 transition-colors shadow-xs"
              >
                <span>Book Legal Consultation (₹3,500)</span>
                <ChevronRight size={14} />
              </Link>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
