import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShieldCheck, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [focusedId, setFocusedId] = useState<string>('test-2'); // default highlight middle

  return (
    <div className="space-y-6" id="testimonials-block">
      {/* Title block */}
      <div>
        <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-5 bg-cyan-400 rounded-full" />
          Testimonials
        </h2>
        <p className="text-xs text-slate-400 mt-1">Verified cyber developers and architects feedback</p>
      </div>

      {/* Grid Layout of Cards replicating the image perfectly */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" id="testimonials-deck">
        {TESTIMONIALS.map((test) => {
          const isFocused = focusedId === test.id;
          return (
            <motion.div
              key={test.id}
              onClick={() => setFocusedId(test.id)}
              whileHover={{ y: -4 }}
              className={`relative cursor-pointer overflow-hidden rounded-xl border p-5 transition-all duration-300 flex flex-col justify-between ${
                isFocused 
                  ? 'border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]' 
                  : 'border-slate-900 bg-slate-950/40 opacity-80 hover:opacity-100 hover:border-slate-800'
              }`}
            >
              {/* Pulsing glow background for focused card */}
              {isFocused && (
                <div className="absolute top-0 right-0 p-3 text-cyan-500/10 shrink-0">
                  <Quote className="h-10 w-10 rotate-180" />
                </div>
              )}

              <div className="space-y-3">
                {/* Micro-stars with real color */}
                <div className="flex items-center space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-3 w-3 ${i < test.rating ? 'fill-cyan-400 text-cyan-400' : 'text-slate-700'}`} 
                    />
                  ))}
                </div>

                {/* Blurbs */}
                <p className="text-[11px] text-slate-300 italic leading-relaxed min-h-[60px]">
                  "{test.content}"
                </p>
              </div>

              {/* Verified Badge */}
              <div className="mt-4 pt-3 border-t border-slate-900/60 flex items-center space-x-3">
                <img 
                  referrerPolicy="no-referrer"
                  src={test.avatar} 
                  alt={test.name} 
                  className="h-9 w-9 rounded-full object-cover border border-cyan-500/20"
                />
                <div>
                  <h4 className="font-display text-xs font-bold text-white flex items-center gap-1">
                    {test.name}
                    {test.verified && (
                      <ShieldCheck className="h-3.5 w-3.5 text-cyan-400" />
                    )}
                  </h4>
                  <p className="text-[9px] text-slate-500 font-mono tracking-wide mt-0.5">
                    {test.role} • {test.company}
                  </p>
                  
                  {isFocused && (
                    <span className="inline-flex items-center text-[8px] font-mono font-semibold text-cyan-400 bg-cyan-950/40 px-1.5 py-0.5 rounded border border-cyan-500/15 mt-1.5 animate-pulse">
                      VERIFIED BUYER
                    </span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
