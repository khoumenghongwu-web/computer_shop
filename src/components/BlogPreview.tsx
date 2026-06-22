import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import { BlogPost } from '../types';
import { BLOG_POSTS } from '../data';

interface BlogPreviewProps {
  onReadPost: (post: BlogPost) => void;
}

export default function BlogPreview({ onReadPost }: BlogPreviewProps) {
  return (
    <div className="space-y-6" id="blog-preview-block">
      {/* Title Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-5 bg-cyan-400 rounded-full" />
          Blog Preview
        </h2>
        <span className="font-mono text-[9px] text-slate-500">TECH_REPORTS_V2</span>
      </div>

      {/* Grid of 3 blogs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="blog-preview-cards">
        {BLOG_POSTS.map((post) => (
          <motion.article
            key={post.id}
            whileHover={{ y: -4 }}
            onClick={() => onReadPost(post)}
            className="group cursor-pointer rounded-xl border border-slate-900 bg-slate-950/40 p-4 transition-colors hover:border-cyan-950/60 flex flex-col justify-between"
          >
            <div className="space-y-3">
              {/* Image thumbnail */}
              <div className="relative aspect-video w-full rounded-lg bg-slate-900 overflow-hidden">
                <img 
                  referrerPolicy="no-referrer"
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute top-2 left-2 text-[8px] font-mono font-bold text-cyan-400 bg-slate-950/80 px-2 py-0.5 rounded border border-cyan-500/10 uppercase">
                  {post.category}
                </span>
              </div>

              {/* Text content details */}
              <div className="space-y-1">
                <div className="flex items-center space-x-2 font-mono text-[9px] text-slate-500">
                  <span className="flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    {post.date}
                  </span>
                  <span>•</span>
                  <span className="flex items-center">
                    <Clock className="h-3 w-3 mr-1" />
                    {post.readTime}
                  </span>
                </div>

                <h3 className="font-display text-xs font-bold text-white group-hover:text-cyan-400 leading-snug transition-colors line-clamp-2">
                  {post.title}
                </h3>
                
                <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                  {post.summary}
                </p>
              </div>
            </div>

            {/* Read action footer */}
            <div className="mt-4 pt-3 border-t border-slate-900 flex items-center justify-between text-cyan-400">
              <span className="text-[10px] font-bold tracking-wide uppercase group-hover:underline">
                Read Article
              </span>
              <div className="rounded border border-cyan-500/20 bg-cyan-950/20 p-1 group-hover:bg-cyan-500 group-hover:text-slate-950 transition-colors">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
