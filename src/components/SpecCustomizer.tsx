import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Cpu, Zap, Activity, Battery, Thermometer, ShieldAlert, Check, ShoppingCart } from 'lucide-react';
import { Product } from '../types';

interface SpecCustomizerProps {
  laptopProduct: Product;
  onAddToCart: (product: Product, specs: Record<string, string>) => void;
}

export default function SpecCustomizer({ laptopProduct, onAddToCart }: SpecCustomizerProps) {
  // Option Choice States
  const [gpu, setGpu] = useState('rtx-4080');
  const [ram, setRam] = useState('32gb');
  const [storage, setStorage] = useState('2tb');
  const [screen, setScreen] = useState('miniled-240hz');

  const [added, setAdded] = useState(false);

  // Price definitions
  const basePrice = 1999.99;
  
  const gpuOptions = [
    { id: 'rtx-4070', label: 'NVIDIA RTX 4070 (8GB VRAM)', priceDiff: -250, perf: 70, thermal: 90, noise: 85 },
    { id: 'rtx-4080', label: 'NVIDIA RTX 4080 (12GB VRAM)', priceDiff: 0, perf: 88, thermal: 80, noise: 75 },
    { id: 'rtx-4090', label: 'NVIDIA RTX 4095 EXTREME (16GB VRAM)', priceDiff: 500, perf: 100, thermal: 65, noise: 60 }
  ];

  const ramOptions = [
    { id: '16gb', label: '16GB LPDDR5X Dual-Channel', priceDiff: -100, compSpeed: 60, battery: 95 },
    { id: '32gb', label: '32GB LPDDR5X Dual-Channel', priceDiff: 0, compSpeed: 85, battery: 90 },
    { id: '64gb', label: '64GB G-FORCE Hyper-Channel', priceDiff: 250, compSpeed: 100, battery: 80 }
  ];

  const storageOptions = [
    { id: '1tb', label: '1TB NVMe PCIe 4.0 SSD', priceDiff: -80, compSpeed: 90 },
    { id: '2tb', label: '2TB NVMe Dual PCIe M.2 SSD', priceDiff: 0, compSpeed: 96 },
    { id: '4tb', label: '4TB RAID Enterprise SSD Cluster', priceDiff: 220, compSpeed: 100 }
  ];

  const screenOptions = [
    { id: 'ips-165hz', label: '16.0" IPS QHD+ 165Hz (Anti-Glare)', priceDiff: -150, renderingColor: 75, battery: 95 },
    { id: 'miniled-240hz', label: '16.0" Mini-LED QHD+ 240Hz (HDR 1000)', priceDiff: 0, renderingColor: 95, battery: 85 },
    { id: 'oled-240hz', label: '16.0" Infinite OLED 3K 240Hz (100% P3)', priceDiff: 180, renderingColor: 100, battery: 75 }
  ];

  // Calculate current specifications values
  const selectedGpuObj = gpuOptions.find(o => o.id === gpu)!;
  const selectedRamObj = ramOptions.find(o => o.id === ram)!;
  const selectedStoObj = storageOptions.find(o => o.id === storage)!;
  const selectedScrObj = screenOptions.find(o => o.id === screen)!;

  const currentPrice = basePrice + selectedGpuObj.priceDiff + selectedRamObj.priceDiff + selectedStoObj.priceDiff + selectedScrObj.priceDiff;

  // Compute dynamic performance bars parameters
  const metrics = {
    graphicsPower: selectedGpuObj.perf,
    compileSpeed: Math.round((selectedRamObj.compSpeed + selectedStoObj.compSpeed) / 2),
    thermalEfficiency: selectedGpuObj.thermal - (ram === '64gb' ? 5 : 0),
    batteryLife: Math.round((selectedRamObj.battery + selectedScrObj.battery) / 2),
  };

  const handleCustomAddToCart = () => {
    const customizedProduct = {
      ...laptopProduct,
      price: parseFloat(currentPrice.toFixed(2))
    };
    
    onAddToCart(customizedProduct, {
      GPU: selectedGpuObj.label,
      RAM: selectedRamObj.label,
      Storage: selectedStoObj.label,
      Display: selectedScrObj.label
    });

    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10" id="spec-customizer-root">
      
      {/* Title head */}
      <div className="border-b border-cyan-950/40 pb-6 text-center sm:text-left">
        <div className="inline-flex items-center space-x-1.5 font-mono text-[10px] text-cyan-400 bg-cyan-950/20 px-3 py-1 rounded-full border border-cyan-500/10 mb-2">
          <Activity className="h-3.5 w-3.5" />
          <span>FIRMWARE SYSTEM: CONFIGURATOR ONLINE</span>
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
          Configure Your Titan Platform
        </h1>
        <p className="text-xs text-slate-400 mt-1 max-w-xl">
          Upgrade GPU silicon processors, high-speed RAM buffers, and enterprise RAID arrays to suit your engineering workflow.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Big render and live performance gauges */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Main Visual Display */}
          <div className="relative rounded-2xl border border-cyan-500/10 bg-slate-950/50 p-4 aspect-[4/3] flex items-center justify-center overflow-hidden shadow-[0_0_20px_rgba(6,182,212,0.05)]">
            <img 
              referrerPolicy="no-referrer"
              src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=600&q=80" 
              alt="Menghong Titan Open Layout"
              className="w-10/12 rounded-lg object-contain"
            />
            
            {/* Absolute HUD glowing accents */}
            <div className="absolute top-4 left-4 font-mono text-[8.5px] text-cyan-400 bg-slate-950/90 px-2.5 py-1 rounded border border-cyan-500/10 shadow-sm leading-normal">
              SECURE CHASSIS // ACTIVE DISSIPATION
            </div>

            <div className="absolute bottom-4 left-4 right-4 bg-slate-950/95 border border-cyan-500/20 rounded-xl p-3 flex justify-between items-center">
              <div>
                <div className="text-[10px] font-mono text-slate-500 uppercase">SPEC CONFIGURED COST</div>
                <div className="text-base font-extrabold font-mono text-cyan-400 cyber-glow-cyan">
                  ${currentPrice.toFixed(2)}
                </div>
              </div>
              <button
                onClick={handleCustomAddToCart}
                disabled={added}
                className={`rounded-lg px-4 py-2.5 text-xs font-semibold tracking-wide transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  added 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-cyan-500 text-slate-950 hover:bg-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]'
                }`}
              >
                {added ? <Check className="h-3.5 w-3.5" /> : <ShoppingCart className="h-3.5 w-3.5" />}
                <span>{added ? 'Added to Deck' : 'Add Current Build'}</span>
              </button>
            </div>
          </div>

          {/* SYSTEM PERFORMANCE GAUGES BLOCK */}
          <div className="rounded-2xl border border-slate-900 bg-slate-950/40 p-5 space-y-4 font-mono text-xs">
            <h3 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
              <Cpu className="h-4 w-4 text-cyan-400 animate-pulse" />
              Real-time System Metrics Monitor
            </h3>
            
            <div className="space-y-3 pt-2">
              {/* Graphics Power */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">GRAPHICAL VECTOR PROCESSING (FLOPS)</span>
                  <span className="text-cyan-400 font-bold">{metrics.graphicsPower}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.graphicsPower}%` }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_8px_rgba(6,182,212,0.5)]"
                  />
                </div>
              </div>

              {/* Compile Speed */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">DEV COMPILATION & RAM BUFFER FLOW</span>
                  <span className="text-cyan-400 font-bold">{metrics.compileSpeed}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.compileSpeed}%` }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-indigo-500"
                  />
                </div>
              </div>

              {/* Thermal Efficiency */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">THERMAL MARGIN (VAPOR HEADROOM)</span>
                  <span className="text-cyan-400 font-bold">{metrics.thermalEfficiency}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.thermalEfficiency}%` }}
                    className={`h-full bg-gradient-to-r ${metrics.thermalEfficiency > 75 ? 'from-cyan-500 to-emerald-500' : 'from-cyan-500 to-rose-500'}`}
                  />
                </div>
              </div>

              {/* Battery Life */}
              <div className="space-y-1">
                <div className="flex justify-between text-[10px]">
                  <span className="text-slate-400">ESTIMATED BATTERY DISCHARGE DECK</span>
                  <span className="text-cyan-400 font-bold">{metrics.batteryLife}%</span>
                </div>
                <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${metrics.batteryLife}%` }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-blue-400"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Specification Options selectors */}
        <div className="lg:col-span-7 space-y-5" id="spec-customizer-selectors">
          
          {/* Select GPU */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-cyan-400" />
              NVIDIA GPU Core Processors
            </label>
            <div className="grid grid-cols-1 gap-2">
              {gpuOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setGpu(opt.id)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    gpu === opt.id 
                      ? 'border-cyan-400 bg-cyan-950/20' 
                      : 'border-slate-900 bg-slate-950/40 hover:border-slate-800'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      {gpu === opt.id && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />}
                      {opt.label}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">
                      {opt.id === 'rtx-4090' ? 'Extreme workload rendering champion' : 'Excellent thermal specs profile'}
                    </p>
                  </div>
                  <span className="text-xs font-bold font-mono text-cyan-400 shrink-0">
                    {opt.priceDiff === 0 ? 'Standard' : opt.priceDiff > 0 ? `+$${opt.priceDiff}` : `-$${Math.abs(opt.priceDiff)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Select RAM */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" />
              Memory Buffers (LPDDR5X)
            </label>
            <div className="grid grid-cols-1 gap-2">
              {ramOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setRam(opt.id)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    ram === opt.id 
                      ? 'border-cyan-400 bg-cyan-950/20' 
                      : 'border-slate-900 bg-slate-950/40 hover:border-slate-800'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      {ram === opt.id && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />}
                      {opt.label}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">Ultra high-speed 7467 MT/s bandwidth</p>
                  </div>
                  <span className="text-xs font-bold font-mono text-cyan-400 shrink-0">
                    {opt.priceDiff === 0 ? 'Standard' : opt.priceDiff > 0 ? `+$${opt.priceDiff}` : `-$${Math.abs(opt.priceDiff)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Select Storage */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Cpu className="h-3.5 w-3.5 text-cyan-400" />
              Storage Expansion Drives
            </label>
            <div className="grid grid-cols-1 gap-2">
              {storageOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setStorage(opt.id)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    storage === opt.id 
                      ? 'border-cyan-400 bg-cyan-950/20' 
                      : 'border-slate-900 bg-slate-950/40 hover:border-slate-800'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      {storage === opt.id && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />}
                      {opt.label}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">Read speeds up to 7400 MB/s limit</p>
                  </div>
                  <span className="text-xs font-bold font-mono text-cyan-400 shrink-0">
                    {opt.priceDiff === 0 ? 'Standard' : opt.priceDiff > 0 ? `+$${opt.priceDiff}` : `-$${Math.abs(opt.priceDiff)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Select Screen Panel */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="h-3.5 w-3.5 text-cyan-400" />
              Color-calibrated Panel Monitors
            </label>
            <div className="grid grid-cols-1 gap-2">
              {screenOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setScreen(opt.id)}
                  className={`flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                    screen === opt.id 
                      ? 'border-cyan-400 bg-cyan-950/20' 
                      : 'border-slate-900 bg-slate-950/40 hover:border-slate-800'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-xs font-bold text-white flex items-center gap-1.5">
                      {screen === opt.id && <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-ping" />}
                      {opt.label}
                    </p>
                    <p className="text-[10px] text-slate-500 font-mono">Precision anti-glare filters included</p>
                  </div>
                  <span className="text-xs font-bold font-mono text-cyan-400 shrink-0">
                    {opt.priceDiff === 0 ? 'Standard' : opt.priceDiff > 0 ? `+$${opt.priceDiff}` : `-$${Math.abs(opt.priceDiff)}`}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
