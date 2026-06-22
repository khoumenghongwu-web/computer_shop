import React from 'react';
import { motion } from 'motion/react';
import { Laptop, Gamepad2, Smartphone, Keyboard, Briefcase, ChevronRight } from 'lucide-react';

interface CategoriesProps {
  onCategorySelect: (category: string) => void;
}

export default function Categories({ onCategorySelect }: CategoriesProps) {
  const primaryCategories = [
    {
      id: 'laptops',
      title: 'Laptops',
      icon: Laptop,
      count: '16 Items',
      color: 'from-cyan-500/20 to-blue-500/5',
      glow: 'shadow-[0_0_15px_rgba(6,182,212,0.15)]',
      image: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'gaming-laptops',
      title: 'Gaming Laptops',
      icon: Gamepad2,
      count: '12 Items',
      color: 'from-purple-500/20 to-pink-500/5',
      glow: 'shadow-[0_0_15px_rgba(168,85,247,0.15)]',
      image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=300&q=80'
    },
    {
      id: 'ultrabooks',
      title: 'Ultrabooks',
      icon: Laptop,
      count: '8 Items',
      color: 'from-blue-500/20 to-emerald-500/5',
      glow: 'shadow-[0_0_15px_rgba(59,130,246,0.15)]',
      image: 'https://images.unsplash.com/photo-1496181130204-755241544e35?auto=format&fit=crop&w=300&q=80'
    }
  ];

  const secondaryCategories = [
    {
      id: 'peripherals',
      title: 'Peripherals',
      icon: Keyboard,
      desc: 'Pro Keyboards, Custom Mice, VR & Spatial Soundsets',
      count: '34 items listed',
      color: 'from-cyan-500/10 to-purple-500/5',
      image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=500&q=80'
    },
    {
      id: 'accessories',
      title: 'Accessories',
      icon: Briefcase,
      desc: 'Transparent GaN Powerbricks, Tactical Sleeves, CNC Stands',
      count: '18 items listed',
      color: 'from-amber-500/10 to-red-500/5',
      image: 'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=500&q=80'
    }
  ];

  return (
    <div className="space-y-6" id="categories-container">
      {/* Block Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold tracking-tight text-white flex items-center gap-2">
          <span className="w-1.5 h-6 bg-cyan-500 rounded-full" />
          Featured Categories
        </h2>
      </div>

      {/* Grid of 3 Main Categories (Top Row) */}
      <div className="grid grid-cols-3 gap-4" id="categories-grid-primary">
        {primaryCategories.map((cat) => {
          const Icon = cat.icon;
          return (
            <motion.div
              key={cat.id}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => onCategorySelect(cat.id)}
              className={`relative cursor-pointer overflow-hidden rounded-xl border border-cyan-950/50 bg-slate-900/40 p-4 transition-all duration-300 ${cat.glow} group`}
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-50 transition-opacity group-hover:opacity-75" />
              
              {/* Product Background Image Overlay */}
              <div className="absolute inset-0 opacity-10 group-hover:opacity-20 transition-opacity">
                <img 
                  referrerPolicy="no-referrer"
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover grayscale brightness-50"
                />
              </div>

              {/* Icon and label */}
              <div className="relative z-10 flex flex-col h-full justify-between min-h-[90px]">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/20 bg-slate-950/60 text-cyan-400 group-hover:border-cyan-400 group-hover:text-cyan-300 transition-colors">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xs font-semibold text-white tracking-wide uppercase mt-3">
                    {cat.title}
                  </h3>
                  <p className="text-[10px] text-slate-500 mt-0.5">{cat.count}</p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Grid of 2 Wide Categories (Bottom Row) */}
      <div className="grid grid-cols-5 gap-4" id="categories-grid-secondary">
        {secondaryCategories.map((cat, index) => {
          const Icon = cat.icon;
          // Peripherals takes 3 columns, Accessories takes 2 columns to mimic mockup perfectly
          const colSpan = index === 0 ? 'col-span-3' : 'col-span-2';
          return (
            <motion.div
              key={cat.id}
              whileHover={{ y: -6, scale: 1.02 }}
              onClick={() => onCategorySelect(cat.id)}
              className={`${colSpan} relative cursor-pointer overflow-hidden rounded-xl border border-cyan-950/50 bg-slate-900/40 p-5 transition-all duration-300 group`}
            >
              {/* Image background overlay for high fidelity */}
              <div className="absolute inset-x-0 bottom-0 top-0 opacity-15 group-hover:opacity-25 transition-opacity">
                <img 
                  referrerPolicy="no-referrer"
                  src={cat.image} 
                  alt={cat.title} 
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* Content overlay */}
              <div className="relative z-10 flex flex-col justify-between h-full min-h-[110px]">
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/20 bg-slate-950/60 text-cyan-400 group-hover:border-cyan-400 transition-colors">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/30 px-2.5 py-0.5 rounded-full border border-cyan-500/10">
                    {cat.count}
                  </span>
                </div>

                <div className="mt-4">
                  <h3 className="font-display text-sm font-semibold text-white flex items-center gap-1 group-hover:text-cyan-400 transition-colors">
                    {cat.title}
                    <ChevronRight className="h-4 w-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-1">
                    {cat.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
