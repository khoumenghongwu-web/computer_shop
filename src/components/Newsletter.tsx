import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, Check, Terminal, Play, Sparkles } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [promoRevealed, setPromoRevealed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setPromoRevealed(true);
    }, 1200);
  };

  return (
    <motion.div
      whileHover={{ borderColor: 'rgba(6,182,212,0.3)' }}
      className="relative rounded-xl border border-slate-900 bg-slate-950/40 p-6 flex flex-col items-center text-center overflow-hidden transition-colors"
      id="newsletter-block"
    >
      <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-cyan-500/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-purple-500/5 blur-3xl pointer-events-none" />

      {/* Decorative corners */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-slate-800" />
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-slate-800" />

      <div className="max-w-md space-y-4 relative z-10 w-full">
        {/* Icon Header */}
        <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/10 bg-cyan-950/20 text-cyan-400">
          <Mail className="h-5 w-5" />
        </div>

        {/* Labels */}
        <div className="space-y-0.5">
          <h2 className="font-display text-lg font-bold text-white flex items-center justify-center gap-1.5">
            Newsletter Signup
          </h2>
          <p className="text-[10px] text-slate-400 leading-normal">
            Subscribe to overclock your tech feed. Get direct inventory drops, driver releases, and code-discount coupons.
          </p>
        </div>

        {/* Input/Button form elements */}
        {status !== 'success' ? (
          <form onSubmit={handleSubscribe} className="space-y-2 w-full">
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus('idle');
                }}
                placeholder="Enter elite developer email..."
                className={`flex-1 rounded-lg border bg-slate-950/80 px-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none transition-colors ${
                  status === 'error' ? 'border-rose-500 focus:border-rose-400' : 'border-slate-800 focus:border-cyan-400/50'
                }`}
              />

              <button
                type="submit"
                disabled={status === 'loading'}
                className="rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold px-5 py-2.5 text-xs transition-colors shadow-[0_0_15px_rgba(6,182,212,0.25)] flex items-center justify-center gap-1.5 shrink-0 cursor-pointer disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-slate-950 border-t-transparent" />
                ) : (
                  'Subscribe'
                )}
              </button>
            </div>
            {status === 'error' && (
              <p className="text-[9px] font-mono text-rose-400 text-left">
                SYSTEM_FAIL: INVALID EMAIL STRING SIGNATURE
              </p>
            )}
          </form>
        ) : (
          /* Animated Success block and Reward Terminal */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-4 w-full"
          >
            <div className="inline-flex items-center space-x-2 rounded-full bg-emerald-950/30 border border-emerald-500/20 px-3 py-1 text-xs font-mono text-emerald-400">
              <Check className="h-3.5 w-3.5" />
              <span>SUBSCRIPTION_AUTHORIZED_OK_V2</span>
            </div>

            {promoRevealed && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="rounded-lg border border-cyan-500/25 bg-slate-950 text-left p-3.5 font-mono text-[10px] space-y-2 relative"
              >
                {/* Visual Glitch particle effects */}
                <span className="absolute top-1.5 right-2 flex items-center text-cyan-400 animate-pulse text-[8px]">
                  <Sparkles className="h-2.5 w-2.5 mr-0.5" />
                  REWARD DROP
                </span>

                <div className="flex items-center space-x-1.5 text-slate-500">
                  <Terminal className="h-3.5 w-3.5 text-cyan-400" />
                  <span>terminal: get --discount-coupon-v3</span>
                </div>
                
                <div className="text-slate-400 leading-normal pt-1 flex items-center justify-between">
                  <span>Welcome deck reward active! Copy coupon code for checkout:</span>
                </div>

                <div className="flex items-center justify-between border border-cyan-500/20 bg-cyan-950/20 rounded px-2.5 py-1.5 text-cyan-300 font-bold tracking-wider select-all text-xs">
                  <span>NEOTECH10</span>
                  <span className="text-[8px] font-normal text-slate-500">CLICK TO SELECT</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
