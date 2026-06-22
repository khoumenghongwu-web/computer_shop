import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Keyboard, Volume2, Sparkles, Sliders, Play, Disc, ArrowRight } from 'lucide-react';

export default function KeyboardSoundTester() {
  const [selectedSwitch, setSelectedSwitch] = useState<'blue' | 'brown' | 'red'>('brown');
  const [pressedKey, setPressedKey] = useState<string | null>(null);
  const [rgbTheme, setRgbTheme] = useState<'cyan' | 'purple' | 'green' | 'off'>('cyan');
  
  const switchesList = [
    { id: 'blue', name: 'Cherry Blue Clicky', desc: 'High pitch, sharp crisp mechanical snap. Intended for typing precision.', color: 'bg-blue-600' },
    { id: 'brown', name: 'Gateron Brown Tactile', desc: 'Slight non-clicky resistance bump. Quiet but deeply satisfying thud.', color: 'bg-amber-800' },
    { id: 'red', name: 'Alpaca Red Linear', desc: 'Dampened, butter smooth linear glide. Ideal for rapid gaming triggers.', color: 'bg-rose-600' }
  ];

  const alphabetLayout = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L', 'ENTER'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M', 'SPACEBAR']
  ];

  // Synthesize realistic mechanical key clicks utilizing Web Audio API! (Saves loading massive assets)
  const playSwitchSound = (switchType: 'blue' | 'brown' | 'red') => {
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      // Node 1: Synthesis Noise Buffer (Creates keycap friction scrape sound)
      const bufferSize = ctx.sampleRate * 0.05; // 50ms pulse
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      
      const noise = ctx.createBufferSource();
      noise.buffer = buffer;
      
      const noiseFilter = ctx.createBiquadFilter();
      noiseFilter.type = 'bandpass';
      
      const noiseGain = ctx.createGain();
      
      // Node 2: Sine Waves (Representing chassis housing resonance thuds)
      const osc = ctx.createOscillator();
      const oscGain = ctx.createGain();

      if (switchType === 'blue') {
        // High clicky crisp snaps
        noiseFilter.frequency.setValueAtTime(2800, ctx.currentTime);
        noiseFilter.Q.setValueAtTime(15, ctx.currentTime);
        noiseGain.gain.setValueAtTime(0.4, ctx.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.02);
        
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, ctx.currentTime);
        oscGain.gain.setValueAtTime(0.12, ctx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.015);
      } else if (switchType === 'brown') {
        // Broad low rumble thuds
        noiseFilter.frequency.setValueAtTime(1000, ctx.currentTime);
        noiseFilter.Q.setValueAtTime(5, ctx.currentTime);
        noiseGain.gain.setValueAtTime(0.2, ctx.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.03);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(130, ctx.currentTime + 0.04);
        oscGain.gain.setValueAtTime(0.4, ctx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);
      } else {
        // Redwood deep dampened thuds
        noiseFilter.frequency.setValueAtTime(700, ctx.currentTime);
        noiseFilter.Q.setValueAtTime(3, ctx.currentTime);
        noiseGain.gain.setValueAtTime(0.12, ctx.currentTime);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(160, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.05);
        oscGain.gain.setValueAtTime(0.5, ctx.currentTime);
        oscGain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.05);
      }

      // Connecting and executing
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(ctx.destination);
      
      osc.connect(oscGain);
      oscGain.connect(ctx.destination);
      
      noise.start();
      osc.start();
      
      noise.stop(ctx.currentTime + 0.08);
      osc.stop(ctx.currentTime + 0.08);
    } catch (e) {
      // AudioContext fails silently on some sandboxed iframes
      console.warn('AudioContext active blocks: ', e);
    }
  };

  const handleKeyTrigger = (keyName: string) => {
    setPressedKey(keyName);
    playSwitchSound(selectedSwitch);
    setTimeout(() => setPressedKey(null), 100);
  };

  // Keyboard Event Listeners (Triggers play on standard keyboard presses)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore text input bindings
      if (document.activeElement?.tagName === 'INPUT' || document.activeElement?.tagName === 'TEXTAREA') {
        return;
      }
      const char = e.key.toUpperCase();
      if (char.length === 1 && char >= 'A' && char <= 'Z') {
        handleKeyTrigger(char);
      } else if (e.key === 'Enter') {
        handleKeyTrigger('ENTER');
      } else if (e.key === ' ') {
        e.preventDefault();
        handleKeyTrigger('SPACEBAR');
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedSwitch]);

  const rgbGlowClass = {
    cyan: 'border-cyan-400 bg-cyan-950/20 text-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.35)]',
    purple: 'border-purple-400 bg-purple-950/20 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.35)]',
    green: 'border-emerald-400 bg-emerald-950/20 text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.35)]',
    off: 'border-slate-800 bg-slate-950/40 text-slate-500 shadow-none'
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10" id="sandbox-root">
      
      {/* Title block */}
      <div className="border-b border-cyan-950/40 pb-6 text-center sm:text-left">
        <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] text-cyan-400 bg-cyan-950/20 px-3 py-1 rounded-full border border-cyan-500/10 mb-2">
          <Keyboard className="h-3.5 w-3.5" />
          <span>PERIPHERALS LAB: INTERACTIVE SANDBOX ACTIVE</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          Accessory Testing & Customizer
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-lg">
          Experiment with mechanical switch sound acoustics and adjust custom RGB neon profiles inside our sandbox console.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side Column: Sound Tester */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-900 bg-slate-950/30 p-6 space-y-5 shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-900/60 pb-3">
              <h2 className="font-display text-sm font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Volume2 className="h-4.5 w-4.5 text-cyan-400" />
                Mechanical Keyboard Sound Simulator
              </h2>
              <span className="font-mono text-[9px] text-slate-500">TYPE ON WORKSTATION KEYBOARD TO TRIGGERS</span>
            </div>

            {/* Switch selector radios */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {switchesList.map((sw) => (
                <button
                  key={sw.id}
                  onClick={() => {
                    setSelectedSwitch(sw.id as any);
                    playSwitchSound(sw.id as any);
                  }}
                  className={`border rounded-xl p-4 text-left cursor-pointer transition-all flex items-start space-x-3 ${
                    selectedSwitch === sw.id 
                      ? 'border-cyan-400 bg-cyan-950/25 shadow-[0_0_12px_rgba(6,182,212,0.15)]' 
                      : 'border-slate-900 bg-slate-950/30'
                  }`}
                >
                  <div className={`h-3 w-3 rounded-full ${sw.color} shrink-0 mt-1 shadow-sm`} />
                  <div>
                    <h3 className="font-sans text-xs font-bold text-white">{sw.name}</h3>
                    <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{sw.desc}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Virtual Keyboard Keycaps deck */}
            <div className="flex flex-col gap-2 bg-slate-950 p-4 rounded-xl border border-slate-900 font-mono">
              {alphabetLayout.map((row, rIdx) => (
                <div key={rIdx} className="flex justify-center gap-1.5">
                  {row.map((item) => {
                    const isPressing = pressedKey === item;
                    const isSpaceOrEnter = item === 'SPACEBAR' || item === 'ENTER';
                    return (
                      <motion.button
                        key={item}
                        onClick={() => handleKeyTrigger(item)}
                        animate={{ 
                          scale: isPressing ? 0.92 : 1,
                          backgroundColor: isPressing ? 'rgba(6,182,212,0.3)' : 'rgba(15,23,42,0.5)',
                          borderColor: isPressing ? 'rgba(34,211,238,0.8)' : 'rgba(30,41,59,0.5)'
                        }}
                        className={`rounded border border-slate-800 text-[10px] font-bold text-slate-300 py-3 cursor-pointer shadow-inner min-w-[32px] sm:min-w-[42px] text-center ${
                          isSpaceOrEnter ? 'px-4 flex-1 text-[8.5px]' : ''
                        }`}
                      >
                        {item}
                      </motion.button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side Column: Light Customizer */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-900 bg-slate-950/30 p-6 space-y-5 flex flex-col justify-between h-full shadow-sm">
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-900/60 pb-3">
                <Sliders className="h-4.5 w-4.5 text-cyan-400" />
                <h2 className="font-display text-sm font-bold text-white uppercase tracking-wider">
                  Aurora Headset Customizer
                </h2>
              </div>

              {/* Headset visualizer block */}
              <div className="relative rounded-xl border border-slate-950 bg-slate-950/80 p-6 aspect-square flex items-center justify-center overflow-hidden">
                
                {/* Simulated Headset Graphics with dynamic glowing rings */}
                <div className="relative w-36 h-36 border border-slate-800/10 rounded-full flex items-center justify-center p-3">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`h-24 w-24 rounded-full border-2 transition-all duration-700 ${
                      rgbTheme === 'cyan' ? 'border-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)]' :
                      rgbTheme === 'purple' ? 'border-purple-400 shadow-[0_0_20px_rgba(168,85,247,0.6)]' :
                      rgbTheme === 'green' ? 'border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.6)]' : 'border-slate-800 shadow-none'
                    }`} />
                  </div>
                  
                  {/* Inner representation of dynamic system waves */}
                  <Disc className={`h-16 w-16 text-slate-700 relative z-10 ${rgbTheme !== 'off' ? 'animate-spin' : ''}`} style={{ animationDuration: '6s' }} />
                </div>

                {/* Absolute active glow badge */}
                <div className="absolute top-3 left-3 text-[8.5px] font-mono text-slate-500 uppercase">
                  LIGHT_PRESET: <span className="text-cyan-400">{rgbTheme}</span>
                </div>
              </div>

              {/* Selection button nodes */}
              <div className="space-y-2">
                <label className="text-[10px] font-mono text-slate-400 uppercase tracking-widest block mb-2">
                  LED Backlight Presets
                </label>
                
                <div className="grid grid-cols-2 gap-2">
                  {['cyan', 'purple', 'green', 'off'].map((theme) => (
                    <button
                      key={theme}
                      onClick={() => setRgbTheme(theme as any)}
                      className={`rounded-lg border px-3 py-2 text-xs font-bold uppercase cursor-pointer text-center tracking-wide transition-all ${
                        rgbTheme === theme 
                          ? rgbGlowClass[theme as keyof typeof rgbGlowClass] 
                          : 'border-slate-900 bg-slate-950 text-slate-500 hover:text-slate-300'
                      }`}
                    >
                      {theme} GLOW
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-900/60 font-mono text-[9px] text-slate-500 leading-normal">
              RGB custom configurations update values directly on-board inside device firmware caches, sync-able automatically.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
