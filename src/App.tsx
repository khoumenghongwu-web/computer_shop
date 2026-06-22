import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Laptop, Keyboard, Headphones, Briefcase, Star, Search, 
  ShoppingCart, ShieldCheck, Mail, Facebook, Twitter, 
  Instagram, Youtube, BookOpen, Clock, Tag, HelpCircle, 
  Cpu, Terminal, Sparkles, X, ChevronRight, Check, Eye 
} from 'lucide-react';

// Data lists & Type structures
import { PRODUCTS, BLOG_POSTS } from './data';
import { Product, CartItem, BlogPost } from './types';

// Component layout frames
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FlashSale from './components/FlashSale';
import WhyChoose from './components/WhyChoose';
import Testimonials from './components/Testimonials';
import ProductsGrid from './components/ProductsGrid';
import BlogPreview from './components/BlogPreview';
import Newsletter from './components/Newsletter';
import Collage from './components/Collage';
import CartDrawer from './components/CartDrawer';
import SpecCustomizer from './components/SpecCustomizer';
import KeyboardSoundTester from './components/KeyboardSoundTester';
import SupportTicket from './components/SupportTicket';

export default function App() {
  const [currentTab, setCurrentTab] = useState<string>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Interactive Spec Quick View modal state
  const [selectedSpecProduct, setSelectedSpecProduct] = useState<Product | null>(null);
  
  // Expanded active blog modal state
  const [activeReadBlog, setActiveReadBlog] = useState<BlogPost | null>(null);

  // Cart operations managers
  const handleAddToCart = (product: Product, selectedSpecs?: Record<string, string>) => {
    setCartItems(prev => {
      // If adding a customized item, treat as a fresh line item, or match exact specs
      const exists = prev.find(item => {
        const sameId = item.product.id === product.id;
        const sameSpecs = JSON.stringify(item.selectedSpecs) === JSON.stringify(selectedSpecs);
        return sameId && sameSpecs;
      });

      if (exists) {
        return prev.map(item => {
          const sameId = item.product.id === product.id;
          const sameSpecs = JSON.stringify(item.selectedSpecs) === JSON.stringify(selectedSpecs);
          return sameId && sameSpecs ? { ...item, quantity: item.quantity + 1 } : item;
        });
      }

      return [...prev, { product, quantity: 1, selectedSpecs }];
    });
  };

  const handleUpdateQuantity = (productId: string, action: 'add' | 'sub') => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId) {
        const nextQty = action === 'add' ? item.quantity + 1 : item.quantity - 1;
        return nextQty > 0 ? { ...item, quantity: nextQty } : item;
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalCartCount = useMemo(() => {
    return cartItems.reduce((acc, item) => acc + item.quantity, 0);
  }, [cartItems]);

  // Integrated Shop Tab States
  const [shopCategory, setShopCategory] = useState<string>('all');
  const [shopSort, setShopSort] = useState<string>('default');
  const [shopPriceRange, setShopPriceRange] = useState<number>(2500);

  // Global search filtering
  const filteredProducts = useMemo(() => {
    let list = PRODUCTS;

    // Search query matches
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || p.category.includes(q));
    }

    // Category matches inside Shop tab
    if (currentTab === 'shop' && shopCategory !== 'all') {
      list = list.filter(p => p.category === shopCategory);
    }

    // Price boundary locks
    if (currentTab === 'shop') {
      list = list.filter(p => p.price <= shopPriceRange);
    }

    // Sort order sequences
    if (shopSort === 'price-low') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (shopSort === 'price-high') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (shopSort === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }, [searchQuery, currentTab, shopCategory, shopSort, shopPriceRange]);

  // Handler to jump to shop with targeted category filter
  const handleCategorySelect = (category: string) => {
    setShopCategory(category);
    setCurrentTab('shop');
  };

  return (
    <div className="relative min-h-screen bg-cyber-bg text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-300 scanline select-none">
      
      {/* Background decoration canvas */}
      <div className="absolute inset-0 bg-cyber-grid opacity-30 pointer-events-none -z-20" />

      {/* Top Navbar */}
      <Navbar 
        currentTab={currentTab}
        setCurrentTab={(tab) => {
          setCurrentTab(tab);
          // Auto scroll to top on transitions
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={totalCartCount}
        openCart={() => setCartOpen(true)}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Main body viewport */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
            {/* If there is active search results outside shop, display quick results strip */}
            {searchQuery && currentTab !== 'shop' && (
              <div className="mb-6 rounded-xl border border-cyan-500/25 bg-cyan-950/20 p-4">
                <div className="flex items-center justify-between mb-3 text-xs text-slate-400">
                  <span>Searching Catalog for: <strong className="text-cyan-400">"{searchQuery}"</strong></span>
                  <button onClick={() => setSearchQuery('')} className="text-rose-400 font-mono hover:underline">CLEAR_FILTER</button>
                </div>
                {filteredProducts.length === 0 ? (
                  <p className="text-xs text-slate-500">NO SECURE HARDWARE MATCHED QUERY PROTOCOL</p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {filteredProducts.slice(0, 4).map(prod => (
                      <div 
                        key={prod.id} 
                        onClick={() => setSelectedSpecProduct(prod)}
                        className="rounded-lg border border-slate-900 bg-slate-950/80 p-2 text-xs flex items-center space-x-3 cursor-pointer hover:border-cyan-500/30 transition-colors"
                      >
                        <img referrerPolicy="no-referrer" src={prod.image} alt="" className="w-8 h-8 rounded object-cover" />
                        <div className="overflow-hidden">
                          <p className="text-white font-bold truncate leading-tight">{prod.name}</p>
                          <p className="text-cyan-400 font-mono text-[10px] mt-0.5">${prod.price}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SCREEN RENDERING CHANGER */}
            {currentTab === 'home' && (
              <div id="home-view" className="space-y-8">
                {/* Hero showcase */}
                <Hero 
                  onShopClick={() => setCurrentTab('laptops')}
                  onAccessoriesClick={() => setCurrentTab('accessories')}
                />

                {/* THE DYNAMIC SPLIT TWO-PANEL GRID FROM MOCKUP IMAGE */}
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start" id="home-split-columns">
                  
                  {/* Left panel column (Categories, Promo, support, Testimonials) */}
                  <div className="xl:col-span-5 space-y-8 flex flex-col justify-start">
                    <Categories onCategorySelect={handleCategorySelect} />
                    <FlashSale onPromoClick={() => handleCategorySelect('gaming-laptops')} />
                    <WhyChoose />
                    <Collage />
                    <Testimonials />
                  </div>

                  {/* Right panel column (Featured Products catalog list, Blogs, Newsletter) */}
                  <div className="xl:col-span-7 space-y-8">
                    <ProductsGrid 
                      onAddToCart={(p) => handleAddToCart(p)} 
                      onQuickView={(p) => setSelectedSpecProduct(p)} 
                    />
                    <BlogPreview onReadPost={(post) => setActiveReadBlog(post)} />
                    <Newsletter />
                  </div>
                </div>
              </div>
            )}

            {currentTab === 'shop' && (
              <div id="shop-view" className="space-y-8">
                {/* Intro Headers */}
                <div className="border-b border-cyan-950/40 pb-5">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">Interactive Shop Catalog</h1>
                  <p className="text-xs text-slate-400 mt-1">Refine options, compare system hardware prices, and add to your active package.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                  {/* Sidebar filters (Desktop only) */}
                  <div className="lg:col-span-1 space-y-6">
                    {/* Category List */}
                    <div className="rounded-xl border border-slate-900 bg-slate-950/40 p-4 space-y-2.5">
                      <h3 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900/60 pb-2">Category selection</h3>
                      <div className="flex flex-col space-y-1 text-xs">
                        {['all', 'gaming-laptops', 'ultrabooks', 'peripherals', 'accessories'].map(cat => (
                          <button
                            key={cat}
                            onClick={() => setShopCategory(cat)}
                            className={`text-left rounded-lg px-2.5 py-1.5 font-medium transition-colors cursor-pointer uppercase ${
                              shopCategory === cat ? 'bg-cyan-950/30 text-cyan-400 border-l border-cyan-400 pl-3' : 'text-slate-400 hover:text-white'
                            }`}
                          >
                            {cat.replace('-', ' ')}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Price Range and Slider */}
                    <div className="rounded-xl border border-slate-900 bg-slate-950/40 p-4 space-y-3">
                      <h3 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900/60 pb-2">Price threshold</h3>
                      <div className="flex justify-between font-mono text-[10px] text-slate-400">
                        <span>Min: $20</span>
                        <span>Max: ${shopPriceRange}</span>
                      </div>
                      <input 
                        type="range" 
                        min="20" 
                        max="5000" 
                        step="50"
                        value={shopPriceRange} 
                        onChange={(e) => setShopPriceRange(parseInt(e.target.value))}
                        className="w-full accent-cyan-500 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
                      />
                    </div>

                    {/* Sorting selectors */}
                    <div className="rounded-xl border border-slate-900 bg-slate-950/40 p-4 space-y-3">
                      <h3 className="font-display text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-900/60 pb-2">Sorting rules</h3>
                      <select 
                        value={shopSort} 
                        onChange={(e) => setShopSort(e.target.value)}
                        className="w-full rounded border border-slate-800 bg-[#0f172a] p-2 text-xs text-slate-300 focus:outline-none"
                      >
                        <option value="default">Default Catalog Order</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Top Rated Stars First</option>
                      </select>
                    </div>
                  </div>

                  {/* Main Grid display area */}
                  <div className="lg:col-span-3 space-y-5">
                    {/* Quick chips bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs bg-slate-950/30 rounded-xl p-3 border border-slate-900">
                      <span className="text-slate-400">Showing <strong className="text-white font-mono">{filteredProducts.length}</strong> items matched standards</span>
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => { setShopCategory('all'); setShopPriceRange(2500); setShopSort('default'); setSearchQuery(''); }}
                          className="font-mono text-[9px] text-cyan-400 bg-cyan-950/30 px-2.5 py-0.5 rounded border border-cyan-500/15 uppercase hover:bg-cyan-500 hover:text-slate-950"
                        >
                          RESET_ALL_FILTERS
                        </button>
                      </div>
                    </div>

                    {/* Compact Product cards grid */}
                    {filteredProducts.length === 0 ? (
                      <div className="text-center py-20 rounded-xl border border-dashed border-slate-900">
                        <p className="text-xs text-slate-400 font-mono">NO SECURE DEVICE ARTIFACT COMPLIES WITH ACTIVE RESTRICTIONS</p>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {filteredProducts.map((prod) => (
                          <motion.div
                            key={prod.id}
                            whileHover={{ y: -4 }}
                            className="group relative rounded-xl border border-slate-900 bg-slate-950/30 p-4 flex flex-col justify-between hover:border-cyan-900/60"
                          >
                            <span className="absolute top-2 right-2 text-[8px] font-mono font-bold text-cyan-400 bg-slate-950/90 border border-cyan-500/10 px-2 py-0.5 rounded uppercase">
                              {prod.category.replace('-', ' ')}
                            </span>

                            {/* Image container */}
                            <div className="relative aspect-square w-full rounded-lg bg-slate-900/40 overflow-hidden mb-3">
                              <img referrerPolicy="no-referrer" src={prod.image} alt={prod.name} className="w-full h-full object-cover transition-transform group-hover:scale-103" />
                              <div className="absolute inset-x-0 bottom-0 top-0 bg-slate-950/15 group-hover:bg-slate-950/60 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <button 
                                  onClick={() => setSelectedSpecProduct(prod)}
                                  className="rounded-lg bg-slate-950 border border-cyan-400/30 text-cyan-400 px-3.5 py-1.5 text-xs flex items-center gap-1 hover:text-white"
                                >
                                  <Eye className="h-4 w-4" />
                                  <span>View Specs</span>
                                </button>
                              </div>
                            </div>

                            {/* Identity */}
                            <div className="space-y-1">
                              <h3 className="font-display text-xs font-bold text-slate-200 line-clamp-1 group-hover:text-cyan-400 transition-colors">{prod.name}</h3>
                              <p className="text-[10px] text-slate-500 line-clamp-2 leading-relaxed h-[30px]">{prod.description}</p>
                              
                              <div className="flex items-center space-x-1 py-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className={`h-2.5 w-2.5 ${i < Math.floor(prod.rating) ? 'fill-cyan-400 text-cyan-400' : 'text-slate-800'}`} />
                                ))}
                                <span className="text-[8px] text-slate-500 pl-1">({prod.reviewsCount})</span>
                              </div>

                              <div className="flex items-baseline space-x-2">
                                <span className="text-sm font-bold font-mono text-cyan-400">${prod.price}</span>
                                {prod.originalPrice && <span className="text-[10px] text-slate-600 line-through font-mono">${prod.originalPrice}</span>}
                              </div>
                            </div>

                            {/* Cart CTA */}
                            <button
                              onClick={() => handleAddToCart(prod)}
                              className="w-full mt-4 rounded bg-cyan-950 border border-cyan-500/20 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 py-2 text-xs font-semibold select-none flex items-center justify-center gap-1 cursor-pointer transition-colors"
                            >
                              <ShoppingCart className="h-3.5 w-3.5" />
                              <span>Install Buffer</span>
                            </button>
                          </motion.div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {currentTab === 'laptops' && (
              <SpecCustomizer 
                laptopProduct={PRODUCTS.find(p => p.id === 'titan-laptop')!} 
                onAddToCart={handleAddToCart}
              />
            )}

            {currentTab === 'accessories' && (
              <KeyboardSoundTester />
            )}

            {currentTab === 'blog' && (
              <div id="blog-view" className="space-y-8">
                {/* Intro headers */}
                <div className="border-b border-cyan-950/40 pb-5">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white">Tech Reports & Articles</h1>
                  <p className="text-xs text-slate-400 mt-1">Deep-dive structural tear-down diagnostics, cooling guides, and custom modding tutorials.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {BLOG_POSTS.map(post => (
                    <motion.article
                      key={post.id}
                      whileHover={{ y: -5 }}
                      onClick={() => setActiveReadBlog(post)}
                      className="group cursor-pointer rounded-xl border border-slate-900 bg-slate-950/40 p-5 flex flex-col justify-between"
                    >
                      <div className="space-y-4">
                        <div className="relative aspect-video rounded-lg overflow-hidden bg-slate-900">
                          <img referrerPolicy="no-referrer" src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform group-hover:scale-103" />
                          <span className="absolute top-2 left-2 text-[8px] font-mono font-bold text-cyan-400 bg-slate-950/90 border border-cyan-500/10 px-2 py-0.5 rounded uppercase">
                            {post.category}
                          </span>
                        </div>

                        <div className="space-y-1.5">
                          <div className="flex items-center space-x-2 font-mono text-[9px] text-slate-500">
                            <span className="flex items-center"><Clock className="h-3 w-3 mr-1" /> {post.readTime}</span>
                            <span>•</span>
                            <span>{post.date}</span>
                          </div>
                          <h3 className="font-display text-sm font-bold text-white group-hover:text-cyan-400 transition-colors line-clamp-1">{post.title}</h3>
                          <p className="text-[11px] text-slate-400 leading-normal line-clamp-3">{post.summary}</p>
                        </div>
                      </div>

                      <div className="mt-5 pt-3 border-t border-slate-900/60 text-[10px] text-cyan-400 uppercase font-bold flex items-center justify-between">
                        <span>Read full archive</span>
                        <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
                      </div>
                    </motion.article>
                  ))}
                </div>
              </div>
            )}

            {currentTab === 'contact' && (
              <SupportTicket />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Cart Drawer Sliding sheet */}
      <CartDrawer 
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* SPEC SPECIFICATIONS MODAL */}
      <AnimatePresence>
        {selectedSpecProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSpecProduct(null)}
              className="absolute inset-0 bg-slate-950"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-lg rounded-2xl border border-cyan-400/30 bg-cyber-dark p-6 shadow-2xl max-h-[85vh] overflow-y-auto space-y-5 z-10"
            >
              {/* Close Button details */}
              <button
                onClick={() => setSelectedSpecProduct(null)}
                className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="flex gap-4 items-center">
                <img referrerPolicy="no-referrer" src={selectedSpecProduct.image} alt="" className="w-16 h-16 rounded object-cover border border-slate-800" />
                <div>
                  <span className="text-[8px] font-mono text-cyan-400 bg-cyan-950/30 border border-cyan-500/10 px-2 py-0.5 rounded tracking-wider uppercase">SECURE HARDWARE DATA</span>
                  <h2 className="font-display text-base font-bold text-white mt-1">{selectedSpecProduct.name}</h2>
                </div>
              </div>

              {/* Specs parameters */}
              <div className="space-y-3.5">
                <div className="space-y-1.5">
                  <h3 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest border-b border-cyan-950 pb-1">Core specifications</h3>
                  {selectedSpecProduct.specs ? (
                    <div className="grid grid-cols-1 gap-1.5 font-mono text-[10px] text-slate-300">
                      {Object.entries(selectedSpecProduct.specs).map(([key, value]) => (
                        <div key={key} className="flex justify-between border-b border-slate-900 pb-1">
                          <span className="text-slate-500 uppercase">{key}:</span>
                          <span className="text-right text-slate-200">{value}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-[10px] leading-relaxed text-slate-400">{selectedSpecProduct.description}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <h3 className="text-[10px] font-mono text-slate-400 uppercase tracking-widest border-b border-cyan-950 pb-1">Elite Features</h3>
                  <ul className="space-y-1 text-[11px] text-slate-300">
                    {selectedSpecProduct.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <ShieldCheck className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Costs & Add buttons */}
              <div className="pt-4 border-t border-cyan-950/40 flex items-center justify-between">
                <div>
                  <span className="text-[9px] font-mono text-slate-500">RETAIL PRICING</span>
                  <h4 className="text-lg font-mono font-bold text-cyan-400">${selectedSpecProduct.price}</h4>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      handleAddToCart(selectedSpecProduct);
                      setSelectedSpecProduct(null);
                    }}
                    className="rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 px-5 py-2 text-xs font-bold transition-all shadow-[0_0_15px_rgba(6,182,212,0.3)] cursor-pointer"
                  >
                    Quick Add to Cart
                  </button>
                  {selectedSpecProduct.id === 'titan-laptop' && (
                    <button
                      onClick={() => {
                        setSelectedSpecProduct(null);
                        setCurrentTab('laptops');
                      }}
                      className="rounded-lg border border-slate-700 bg-slate-900 text-slate-300 px-4 py-2 text-xs transition-colors hover:text-white"
                    >
                      Spec customizer
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* EXPANDED BLOG READER MODAL */}
      <AnimatePresence>
        {activeReadBlog && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReadBlog(null)}
              className="absolute inset-0 bg-slate-950"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-2xl rounded-2xl border border-cyan-400/20 bg-cyber-dark p-6 shadow-2xl max-h-[85vh] overflow-y-auto space-y-4 z-10"
              id="blog-reader-modal"
            >
              {/* Close command */}
              <button
                onClick={() => setActiveReadBlog(null)}
                className="absolute top-4 right-4 rounded-lg p-1 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="space-y-4">
                <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                  <img referrerPolicy="no-referrer" src={activeReadBlog.image} alt="" className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 text-[8.5px] font-mono font-bold text-cyan-400 bg-slate-950/90 border border-cyan-500/10 px-3 py-1 rounded uppercase">
                    {activeReadBlog.category}
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 font-mono text-[9px] text-slate-500">
                    <span className="flex items-center"><Clock className="h-3.5 w-3.5 mr-1" /> {activeReadBlog.readTime}</span>
                    <span>•</span>
                    <span>{activeReadBlog.date}</span>
                  </div>
                  
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                    {activeReadBlog.title}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal p-4 border-l border-cyan-500/20 bg-slate-950/40 rounded-r-lg whitespace-pre-wrap">
                  {activeReadBlog.content}
                </p>

                <div className="flex justify-between items-center pt-4 border-t border-slate-900 font-mono text-[9px] text-slate-500">
                  <span>SECURED ARCHIVE STREAM LOG_OK</span>
                  <button
                    onClick={() => setActiveReadBlog(null)}
                    className="text-cyan-400 hover:underline hover:text-cyan-300"
                  >
                    CLOSE_READER_STREAM
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FOOTER ACCORDING TO CYBER THEME MOCKUP */}
      <footer className="border-t border-cyan-950/40 bg-[#070b13] py-14" id="app-footer">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-6 gap-8 text-xs font-normal">
          
          {/* Col 1 Brand detail */}
          <div className="col-span-2 space-y-4">
            <div className="flex items-center space-x-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-950/20 text-cyan-400">
                <Cpu className="h-4.5 w-4.5 animate-pulse" />
              </div>
              <span className="font-display text-lg font-bold tracking-wider text-white">Menghong_shop</span>
            </div>
            <p className="text-[10px] text-slate-400 leading-relaxed max-w-xs">
              Empowering next-gen creators, gaming legends, and lead architects with high-powered custom silicon architectures and peripheral acoustic engineering.
            </p>
            {/* Social media connections */}
            <div className="flex items-center space-x-3.5 text-slate-400">
              <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Facebook Link"><Facebook className="h-4 w-4" /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Twitter Link"><Twitter className="h-4 w-4" /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Instagram Link"><Instagram className="h-4 w-4" /></a>
              <a href="#" className="hover:text-cyan-400 transition-colors" aria-label="Youtube Link"><Youtube className="h-4 w-4" /></a>
            </div>
          </div>

          {/* Col 2 - About links */}
          <div className="col-span-1 space-y-3">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">About</h4>
            <ul className="space-y-1.5 text-slate-400 font-medium">
              <li><button onClick={() => setCurrentTab('home')} className="hover:text-cyan-400 hover:underline">Core Brand</button></li>
              <li><button onClick={() => setCurrentTab('blog')} className="hover:text-cyan-400 hover:underline">Engineering blog</button></li>
              <li><button onClick={() => setCurrentTab('contact')} className="hover:text-cyan-400 hover:underline">Inquiry lines</button></li>
            </ul>
          </div>

          {/* Col 3 - Shop categories */}
          <div className="col-span-1 space-y-3">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Shop</h4>
            <ul className="space-y-1.5 text-slate-400 font-medium">
              <li><button onClick={() => handleCategorySelect('gaming-laptops')} className="hover:text-cyan-400 hover:underline">Gaming rigs</button></li>
              <li><button onClick={() => handleCategorySelect('peripherals')} className="hover:text-cyan-400 hover:underline">Peripherals deck</button></li>
              <li><button onClick={() => handleCategorySelect('accessories')} className="hover:text-cyan-400 hover:underline">Accessory catalog</button></li>
            </ul>
          </div>

          {/* Col - Support links */}
          <div className="col-span-1 space-y-3">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Support</h4>
            <ul className="space-y-1.5 text-slate-400 font-medium">
              <li><button onClick={() => setCurrentTab('contact')} className="hover:text-cyan-400 hover:underline">Support Desk</button></li>
              <li><a href="#" className="hover:text-cyan-400 hover:underline">Product FAQs</a></li>
              <li><a href="#" className="hover:text-cyan-400 hover:underline">Driver Archives</a></li>
            </ul>
          </div>

          {/* Col 5 - Legal Policies */}
          <div className="col-span-1 space-y-3">
            <h4 className="font-display text-xs font-bold text-white uppercase tracking-wider">Policies</h4>
            <ul className="space-y-1.5 text-slate-400 font-medium">
              <li><a href="#" className="hover:text-cyan-400 hover:underline">Licensing details</a></li>
              <li><a href="#" className="hover:text-cyan-400 hover:underline">Warranty terms</a></li>
              <li><a href="#" className="hover:text-cyan-400 hover:underline">Cargo assurance</a></li>
            </ul>
          </div>

        </div>

        {/* copyright notes */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[10px] text-slate-500 font-mono">
          <p>© 2026 Menghong_shop platforms. All rights secured internationally.</p>
          <p className="mt-2 sm:mt-0">SECURE LINK STATUS: ONLINE // PEER 2 PEER AUTHORIZED</p>
        </div>
      </footer>

    </div>
  );
}
