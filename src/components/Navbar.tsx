import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ShoppingCart, User, Menu, X, Terminal, Cpu, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentTab: string;
  setCurrentTab: (tab: string) => void;
  cartCount: number;
  openCart: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function Navbar({
  currentTab,
  setCurrentTab,
  cartCount,
  openCart,
  searchQuery,
  setSearchQuery
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'shop', label: 'Shop' },
    { id: 'laptops', label: 'Laptops' },
    { id: 'accessories', label: 'Accessories' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-cyan-950/40 bg-cyber-bg/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div 
          onClick={() => setCurrentTab('home')}
          className="flex cursor-pointer items-center space-x-2 group"
          id="navbar-logo"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-950/20 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.15)] group-hover:border-cyan-400 group-hover:text-cyan-300 transition-colors">
            <Cpu className="h-5 w-5 animate-pulse" />
            <div className="absolute inset-0 -z-10 rounded-lg bg-cyan-400/5 opacity-0 group-hover:opacity-100 blur-sm transition-opacity" />
          </div>
          <span className="font-display text-xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400 group-hover:from-cyan-300 group-hover:to-blue-300 transition-all font-sans">
            Laptop_shop
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8" id="navbar-desktop-nav">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setCurrentTab(item.id)}
                className={`relative px-1 py-2 font-display text-sm font-medium tracking-wide transition-colors duration-200 z-10 ${
                  isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-slate-200'
                }`}
                id={`nav-link-${item.id}`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="activeNavLine"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-500 to-blue-500 shadow-[0_0_8px_rgba(6,182,212,0.6)]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Widgets */}
        <div className="flex items-center space-x-4" id="navbar-actions">
          {/* Search Bar - Expandable */}
          <div className="relative hidden sm:flex items-center">
            <AnimatePresence>
              {showSearch || searchQuery ? (
                <motion.input
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 180, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  type="text"
                  placeholder="Search catalog..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="rounded-full border border-cyan-500/20 bg-slate-950/60 px-4 py-1 text-xs text-slate-200 placeholder-slate-500 focus:border-cyan-400/50 focus:outline-none focus:ring-1 focus:ring-cyan-400/30"
                  id="navbar-search-input"
                />
              ) : null}
            </AnimatePresence>
            <button
              onClick={() => setShowSearch(!showSearch)}
              className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900/40 transition-colors"
              aria-label="Search"
              id="navbar-search-btn"
            >
              <Search className="h-5 w-5" />
            </button>
          </div>

          {/* Cart Icon Menu */}
          <button
            onClick={openCart}
            className="relative p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-slate-900/40 transition-colors"
            id="navbar-cart-btn"
            aria-label="Open Shopping Cart"
          >
            <ShoppingCart className="h-5 w-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-cyan-500 text-[10px] font-bold text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          {/* Profile Badge Status */}
          <div className="relative group cursor-pointer" id="navbar-profile-btn">
            <div className="flex h-8 w-8 items-center justify-center rounded-full border border-cyan-500/20 bg-slate-900 text-slate-300 group-hover:border-cyan-400/50 transition-colors">
              <User className="h-4 w-4" />
            </div>
            {/* Soft Online Dot */}
            <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-cyan-400 ring-2 ring-cyber-bg shadow-[0_0_5px_rgba(34,211,238,0.8)]" />
          </div>

          {/* Mobile Menu Toggler */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 md:hidden"
            id="navbar-mobile-toggle"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-cyan-950/40 bg-slate-950/95 backdrop-blur-lg md:hidden"
            id="navbar-mobile-drawer"
          >
            <div className="space-y-1 px-4 py-4 sm:px-6">
              {/* Search in Mobile Menu */}
              <div className="pb-3 pt-1">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search Laptop..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded-lg border border-cyan-500/20 bg-slate-900/60 px-4 py-2 pl-10 text-sm text-slate-200 placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                  <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                </div>
              </div>

              {navItems.map((item) => {
                const isActive = currentTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      setCurrentTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`block w-full text-left rounded-lg px-3 py-2 text-base font-medium transition-colors ${
                      isActive 
                        ? 'bg-cyan-950/30 text-cyan-400 border-l-2 border-cyan-400' 
                        : 'text-slate-400 hover:bg-slate-900/40 hover:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
