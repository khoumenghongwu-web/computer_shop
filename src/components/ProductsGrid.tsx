import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ShoppingCart, Check, Info, ZoomIn, Cpu, Eye } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS } from '../data';

interface ProductsGridProps {
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductsGrid({ onAddToCart, onQuickView }: ProductsGridProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  // Separating primary display products
  const gridProducts = PRODUCTS.slice(0, 4); // First 4 items for compact grid
  const sliderProducts = PRODUCTS.slice(0, 3); // Main hero items for larger carousel

  const handleAddClick = (prod: Product) => {
    onAddToCart(prod);
    setAddedIds(prev => ({ ...prev, [prod.id]: true }));
    setTimeout(() => {
      setAddedIds(prev => ({ ...prev, [prod.id]: false }));
    }, 1500);
  };

  return (
    <div className="space-y-6" id="products-catalog-block">
      
      {/* Title block */}
      <div className="flex items-center justify-between">
        <h2 className="font-display text-xl font-bold text-white flex items-center gap-2">
          <span className="w-1.5 h-5 bg-cyan-400 rounded-full" />
          Featured Products
        </h2>
        <span className="font-mono text-[10px] text-cyan-400 bg-cyan-950/20 px-2.5 py-0.5 rounded-full border border-cyan-500/15">
          CATALOG_ON_LINE
        </span>
      </div>

      {/* Grid: 2 columns or 4 compact items depending on width */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" id="products-compact-grid">
        {gridProducts.map((prod) => {
          const isAdded = addedIds[prod.id];
          return (
            <motion.div
              key={prod.id}
              whileHover={{ y: -3 }}
              className="group relative rounded-xl border border-slate-900 bg-slate-950/40 p-3 flex flex-col justify-between hover:border-cyan-900/60 transition-colors"
            >
              {/* Image box */}
              <div className="relative aspect-square w-full rounded-lg bg-slate-900/60 overflow-hidden mb-2.5">
                <img 
                  referrerPolicy="no-referrer"
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button 
                    onClick={() => onQuickView(prod)}
                    className="p-1.5 cursor-pointer rounded-lg bg-slate-900/95 border border-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 transition-all text-xs"
                    title="Quick Specs Summary"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Identity & stats block */}
              <div className="space-y-1">
                <h3 className="font-display text-[11px] font-bold text-slate-200 line-clamp-1 group-hover:text-cyan-400 transition-colors">
                  {prod.name}
                </h3>
                
                {/* Visual Stars */}
                <div className="flex items-center space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-2.5 w-2.5 ${i < Math.floor(prod.rating) ? 'fill-cyan-400 text-cyan-400' : 'text-slate-800'}`} 
                    />
                  ))}
                  <span className="text-[8px] text-slate-500 font-mono pl-1">({prod.reviewsCount})</span>
                </div>

                {/* Costs */}
                <div className="flex items-baseline space-x-1.5 pt-0.5">
                  <span className="text-xs font-bold font-mono text-cyan-400">${prod.price}</span>
                  {prod.originalPrice && (
                    <span className="text-[9px] text-slate-600 line-through font-mono">${prod.originalPrice}</span>
                  )}
                </div>
              </div>

              {/* Add trigger */}
              <button
                onClick={() => handleAddClick(prod)}
                disabled={isAdded}
                className={`w-full mt-3 rounded py-1.5 text-[10px] font-semibold tracking-wide transition-all flex items-center justify-center space-x-1 cursor-pointer ${
                  isAdded 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-cyan-950 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-3 w-3 animate-bounce" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-3 w-3" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Row 2 Grid (Repeats / adds variety per mockup) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3" id="products-compact-grid-r2">
        {PRODUCTS.slice(4, 8).map((prod) => {
          const isAdded = addedIds[prod.id];
          return (
            <motion.div
              key={prod.id}
              whileHover={{ y: -3 }}
              className="group relative rounded-xl border border-slate-900 bg-slate-950/40 p-3 flex flex-col justify-between hover:border-cyan-900/60 transition-colors"
            >
              {/* Image box */}
              <div className="relative aspect-square w-full rounded-lg bg-slate-900/60 overflow-hidden mb-2.5">
                <img 
                  referrerPolicy="no-referrer"
                  src={prod.image} 
                  alt={prod.name} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-slate-950/0 group-hover:bg-slate-950/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <button 
                    onClick={() => onQuickView(prod)}
                    className="p-1.5 cursor-pointer rounded-lg bg-slate-900/95 border border-cyan-500/20 text-cyan-400 hover:text-white hover:border-cyan-400 transition-all text-xs"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Identity & stats block */}
              <div className="space-y-1">
                <h3 className="font-display text-[11px] font-bold text-slate-200 line-clamp-1 group-hover:text-cyan-400 transition-colors">
                  {prod.name}
                </h3>
                
                {/* Visual Stars */}
                <div className="flex items-center space-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`h-2.5 w-2.5 ${i < Math.floor(prod.rating) ? 'fill-cyan-400 text-cyan-400' : 'text-slate-800'}`} 
                    />
                  ))}
                  <span className="text-[8px] text-slate-500 font-mono pl-1">({prod.reviewsCount})</span>
                </div>

                {/* Costs */}
                <div className="flex items-baseline space-x-1.5 pt-0.5">
                  <span className="text-xs font-bold font-mono text-cyan-400">${prod.price}</span>
                  {prod.originalPrice && (
                    <span className="text-[9px] text-slate-600 line-through font-mono">${prod.originalPrice}</span>
                  )}
                </div>
              </div>

              {/* Add trigger */}
              <button
                onClick={() => handleAddClick(prod)}
                disabled={isAdded}
                className={`w-full mt-3 rounded py-1.5 text-[10px] font-semibold tracking-wide transition-all flex items-center justify-center space-x-1 cursor-pointer ${
                  isAdded 
                    ? 'bg-emerald-600 text-white' 
                    : 'bg-cyan-950 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-3 w-3 animate-bounce" />
                    <span>Added!</span>
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-3 w-3" />
                    <span>Add to Cart</span>
                  </>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Slide Carousel showing detailed items */}
      <div className="relative border border-cyan-950/30 rounded-2xl bg-cyan-950/5 p-4" id="products-interactive-carousel">
        <h3 className="font-display text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          Cybernetic Spec Showlists
        </h3>

        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4"
            >
              <img 
                referrerPolicy="no-referrer"
                src={sliderProducts[activeSlide].image} 
                alt={sliderProducts[activeSlide].name} 
                className="w-full sm:w-28 aspect-square rounded-xl object-cover border border-cyan-500/10 shrink-0"
              />
              <div className="space-y-1.5 text-center sm:text-left flex-1">
                <span className="text-[8px] font-mono text-cyan-400 bg-cyan-950/30 px-2 py-0.5 rounded border border-cyan-500/10 uppercase">
                  Featured Specs High
                </span>
                <h4 className="font-display text-sm font-bold text-white leading-normal">
                  {sliderProducts[activeSlide].name}
                </h4>
                <p className="text-[10px] text-slate-400 leading-normal line-clamp-2">
                  {sliderProducts[activeSlide].description}
                </p>
                <div className="flex items-center justify-center sm:justify-start space-x-3 pt-1">
                  <span className="text-xs font-bold font-mono text-cyan-400">${sliderProducts[activeSlide].price}</span>
                  <button 
                    onClick={() => handleAddClick(sliderProducts[activeSlide])}
                    className="rounded bg-cyan-500 px-3 py-1 text-[10px] font-bold text-slate-950 hover:bg-cyan-400 transition-colors cursor-pointer"
                  >
                    Quick Buy
                  </button>
                  <button 
                    onClick={() => onQuickView(sliderProducts[activeSlide])}
                    className="text-[10px] text-slate-400 hover:text-white underline"
                  >
                    Spec Sheets
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Carousel indicators dots */}
        <div className="flex justify-center space-x-1.5 mt-4">
          {sliderProducts.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              className={`h-1.5 rounded-full transition-all ${idx === activeSlide ? 'w-4.5 bg-cyan-400 shadow-[0_0_8px_rgba(6,182,212,0.6)]' : 'w-1.5 bg-slate-800'}`}
              aria-label={`Slide target ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
