import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, Percent, Zap, Hourglass } from 'lucide-react';

interface FlashSaleProps {
  onPromoClick: () => void;
}

export default function FlashSale({ onPromoClick }: FlashSaleProps) {
  // Simple countdown clocks
  const [timeLeft, setTimeLeft] = useState({
    hours: 4,
    minutes: 36,
    seconds: 42
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          clearInterval(timer);
          return prev;
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      whileHover={{ scale: 1.01 }}
      onClick={onPromoClick}
      className="relative overflow-hidden rounded-xl border-2 border-cyan-400 bg-slate-950/70 p-6 flex flex-col md:flex-row items-center justify-between shadow-[0_0_20px_rgba(34,211,238,0.25)] cursor-pointer group"
      id="flash-sale-banner"
    >
      {/* Absolute cyber energy beam lines running in background */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-blue-500/5 to-purple-500/5" />
      <div className="absolute -left-16 bottom-0 top-0 w-24 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent skew-x-12 translate-x-32 group-hover:translate-x-[700px] transition-transform duration-1000 ease-out" />

      {/* Glow corner decorations */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-cyan-400" />
      <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-cyan-400" />
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-cyan-400" />
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-cyan-400" />

      {/* Left Block: Heading */}
      <div className="relative z-10 flex items-center space-x-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-cyan-950 border border-cyan-400/50 text-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.3)] group-hover:scale-110 transition-transform">
          <Zap className="h-6 w-6 fill-cyan-400/30 animate-pulse" />
        </div>
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-white cyber-glow-cyan uppercase font-sans">
            Flash Sale - Up to 30% Off
          </h2>
          <p className="text-xs text-cyan-300/80 font-mono mt-0.5 tracking-wide">
            LIMITED TIME SYSTEM OVERCLOCK DEALS ACTIVE
          </p>
        </div>
      </div>

      {/* Right Block: Live Countdown Module */}
      <div className="relative z-10 mt-4 md:mt-0 flex items-center space-x-3 bg-cyan-950/30 border border-cyan-500/20 rounded-lg px-4 py-2 font-mono" id="flash-sale-countdown">
        <span className="flex items-center text-xs text-slate-400 mr-1.5 uppercase font-medium">
          <Hourglass className="h-3.5 w-3.5 text-cyan-400 mr-1 animate-spin" />
          Closes in:
        </span>
        
        <div className="flex items-center space-x-1 text-cyan-400 font-bold">
          <span className="bg-slate-950/80 px-2 py-1 rounded text-sm min-w-[28px] text-center">{String(timeLeft.hours).padStart(2, '0')}</span>
          <span className="text-xs text-slate-600">:</span>
          <span className="bg-slate-950/80 px-2 py-1 rounded text-sm min-w-[28px] text-center">{String(timeLeft.minutes).padStart(2, '0')}</span>
          <span className="text-xs text-slate-600">:</span>
          <span className="bg-slate-950/80 px-2 py-1 rounded text-sm min-w-[28px] text-center text-rose-400">{String(timeLeft.seconds).padStart(2, '0')}</span>
        </div>
      </div>
    </motion.div>
  );
}
