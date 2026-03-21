import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { BLOG_POSTS } from '@/lib/mock-data';

export default function Blog() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-black mb-4">Thoughts & <span className="text-gradient">Ideas</span></h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Writing about web development, architecture, and my journey in tech.
        </p>
      </div>

      {/* Featured Post */}
      {BLOG_POSTS.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-14 rounded-xl overflow-hidden glass-panel group card-hover"
        >
          <div className="grid md:grid-cols-2">
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-4 text-sm text-primary font-semibold mb-6">
                <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" />{BLOG_POSTS[0].date}</span>
                <span className="text-border">•</span>
                <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{BLOG_POSTS[0].readTime}</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4 leading-tight group-hover:text-primary transition-colors">
                {BLOG_POSTS[0].title}
              </h2>
              <p className="text-muted-foreground text-lg mb-8 leading-relaxed">{BLOG_POSTS[0].excerpt}</p>
              <div className="mt-auto flex items-center justify-between">
                <div className="flex gap-2">
                  {BLOG_POSTS[0].tags.map(tag => (
                    <span key={tag} className="px-3 py-1 bg-primary/10 text-primary rounded-xl text-xs font-semibold border border-primary/20">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="flex items-center gap-2 text-foreground font-bold hover:text-primary transition-colors group/btn">
                  Read Article <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
            <div className="hidden md:block relative bg-primary/5 border-l border-border overflow-hidden">
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)', backgroundSize: '24px 24px' }} />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl font-black text-primary/10 select-none">01</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {BLOG_POSTS.slice(1).map((post, i) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="glass-panel p-7 flex flex-col card-hover group"
          >
            <div className="flex items-center gap-3 text-xs text-muted-foreground font-medium mb-4">
              <span>{post.date}</span>
              <span className="text-border">•</span>
              <span>{post.readTime}</span>
            </div>

            <h3 className="text-xl font-black text-foreground mb-3 group-hover:text-primary transition-colors leading-snug">
              {post.title}
            </h3>

            <p className="text-muted-foreground text-sm mb-6 flex-1 line-clamp-3 leading-relaxed">
              {post.excerpt}
            </p>

            <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
              <div className="flex gap-2">
                {post.tags.map(tag => (
                  <span key={tag} className="text-xs font-bold text-primary">
                    #{tag}
                  </span>
                ))}
              </div>
              <button className="w-8 h-8 rounded-xl flex items-center justify-center bg-secondary border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-all">
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
