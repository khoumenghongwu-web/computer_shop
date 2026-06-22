import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, ArrowRight, ShieldCheck, Terminal, Cpu } from 'lucide-react';

interface HeroProps {
  onShopClick: () => void;
  onAccessoriesClick: () => void;
}

export default function Hero({ onShopClick, onAccessoriesClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden border border-cyan-900/40 rounded-3xl bg-cyber-dark cyber-glow-border-cyan cyber-grid mx-auto max-w-7xl mt-6 px-6 lg:px-12 py-16 sm:py-20 lg:py-24" id="home-hero">
      
      {/* Decorative Cyan and Purple Neon Accents */}
      <div className="absolute top-0 right-0 h-96 w-96 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column Content */}
        <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
          
          {/* Cyberpunk Launcher Tags */}
          <motion.div 
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 rounded-full border border-cyan-500/30 bg-cyan-950/20 px-3 py-1 text-xs font-mono text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.1)]"
            id="hero-launcher-tag"
          >
            <Sparkles className="h-3 w-3 animate-spin text-cyan-400" />
            <span>PROJECT: LAPTOP QUANTUM DEPLOYED v1.4</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none"
            id="hero-heading"
          >
            Power Meets <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 cyber-glow-cyan font-sans">Performance</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-slate-300 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 font-normal leading-relaxed"
            id="hero-subheading"
          >
            Premium laptops and accessories engineered for creators, competitive gamers, and master software developers.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            id="hero-cta-group"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              onClick={onShopClick}
              className="w-full sm:w-auto cursor-pointer rounded-full bg-cyan-500 px-8 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-400 transition-colors shadow-[0_0_20px_rgba(6,182,212,0.4)] flex items-center justify-center space-x-2"
              id="hero-btn-shop"
            >
              <span>Shop Laptops</span>
              <ArrowRight className="h-4 w-4" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05, borderColor: 'rgba(6,182,212,0.8)', backgroundColor: 'rgba(6,182,212,0.05)' }}
              whileTap={{ scale: 0.98 }}
              onClick={onAccessoriesClick}
              className="w-full sm:w-auto cursor-pointer rounded-full border border-slate-700 bg-[#0f172a]/60 px-8 py-3 text-sm font-semibold text-slate-200 transition-colors flex items-center justify-center"
              id="hero-btn-explore"
            >
              Explore Accessories
            </motion.button>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="grid grid-cols-3 gap-4 border-t border-cyan-950/40 pt-6 font-mono text-[11px] text-slate-500 max-w-sm mx-auto lg:mx-0"
          >
            <div>
              <div className="text-cyan-400 font-bold text-sm">240Hz</div>
              <div>DISPLAY RATE</div>
            </div>
            <div>
              <div className="text-cyan-400 font-bold text-sm">&lt;1ms</div>
              <div>POLLING RESP.</div>
            </div>
            <div>
              <div className="text-cyan-400 font-bold text-sm">RTX 4090</div>
              <div>MAX POWER</div>
            </div>
          </motion.div>
        </div>

        {/* Right Column Tech Showcase */}
        <div className="lg:col-span-6 relative flex justify-center lg:justify-end" id="hero-showcase">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 15 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="relative w-full max-w-md sm:max-w-lg lg:max-w-xl aspect-[4/3] rounded-2xl overflow-hidden border border-cyan-500/20 bg-cyan-950/10 p-2 shadow-[0_0_30px_rgba(6,182,212,0.1)] group"
          >
            {/* The main composite product showcase image matching the mockup */}
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80" 
              alt="Laptop Premium Gaming Station" 
              className="h-full w-full object-cover rounded-xl border border-cyan-950/30 transition-transform duration-700 group-hover:scale-105"
            />
            
            {/* Real-time decorative HUD info overlay */}
            <div className="absolute top-4 left-4 rounded bg-slate-950/80 border border-cyan-400/30 px-2 py-1 font-mono text-[10px] text-cyan-400 shadow-md">
              <span className="inline-block h-2 w-2 rounded-full bg-cyan-400 animate-ping mr-1.5" />
              HUD: TITAN_STREAM_ON
            </div>

            <div className="absolute bottom-4 right-4 rounded-lg bg-slate-950/85 border border-cyan-500/20 px-3 py-2 font-mono text-[10px] text-slate-300 shadow-md text-right max-w-[200px]">
              <div className="text-cyan-400 font-bold text-[11px] mb-0.5">Dual Vapor Chambers</div>
              Sustained 175w GPU load without heat throttling limits.
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
