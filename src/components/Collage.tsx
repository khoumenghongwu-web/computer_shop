import React from 'react';
import { motion } from 'motion/react';
import { Image, ZoomIn } from 'lucide-react';

export default function Collage() {
  const collageImages = [
    {
      id: 'img-1',
      url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
      alt: 'System architect debugging workspace',
      gridSpan: 'row-span-2 col-span-2'
    },
    {
      id: 'img-2',
      url: 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80',
      alt: 'Collaborative development scrum',
      gridSpan: 'col-span-2 h-[120px]'
    },
    {
      id: 'img-3',
      url: 'https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=400&q=80',
      alt: 'High-density desk workspace setup',
      gridSpan: 'col-span-2 h-[140px]'
    },
    {
      id: 'img-4',
      url: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80',
      alt: 'Immersive dark gaming cockpit',
      gridSpan: 'row-span-2 col-span-2 h-full'
    }
  ];

  return (
    <div className="space-y-4" id="collage-block">
      {/* Block Header */}
      <div>
        <h2 className="font-display text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <Image className="h-4 w-4 text-cyan-400" />
          Production Vibe Deck
        </h2>
      </div>

      {/* Grid container replicating the bento layout */}
      <div className="grid grid-cols-4 gap-2.5 h-[280px]" id="collage-grid">
        {/* Left vertical image */}
        <div className="col-span-1 h-full rounded-xl overflow-hidden border border-slate-900 bg-slate-950/20 relative group">
          <img 
            referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" 
            alt="Lead engineering architect" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100" />
        </div>

        {/* Middle dual stacks */}
        <div className="col-span-2 flex flex-col gap-2.5 h-full">
          <div className="h-[135px] rounded-xl overflow-hidden border border-slate-900 bg-slate-950/20 relative group">
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=400&q=80" 
              alt="UI Design workspace layout" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100" />
          </div>
          <div className="h-[135px] rounded-xl overflow-hidden border border-slate-900 bg-slate-950/20 relative group">
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1547082299-de196ea013d6?auto=format&fit=crop&w=400&q=80" 
              alt="Interactive UI mockup boards" 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-x-0 bottom-0 top-0 bg-slate-950/15 group-hover:bg-slate-950/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100" />
          </div>
        </div>

        {/* Right vertical image */}
        <div className="col-span-1 h-full rounded-xl overflow-hidden border border-slate-900 bg-slate-950/20 relative group">
          <img 
            referrerPolicy="no-referrer"
            src="https://images.unsplash.com/photo-1538481199705-c710c4e965fc?auto=format&fit=crop&w=400&q=80" 
            alt="Cyberpunk workspace gaming lounge" 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100" />
        </div>
      </div>
    </div>
  );
}
