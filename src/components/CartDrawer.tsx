import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, Plus, Minus, Tag, CreditCard, ShieldCheck, ShoppingBag, Terminal, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, action: 'add' | 'sub') => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const [checkoutStatus, setCheckoutStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  // Calculates sums
  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const shipping = subtotal > 500 ? 0 : 25; // free over $500
  const tax = (subtotal - discountAmount) * 0.08; // 8% sales tax
  const grandTotal = subtotal - discountAmount + shipping + tax;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = couponCode.trim().toUpperCase();

    if (normalized === 'NEOTECH10') {
      setDiscountPercent(10);
      setAppliedCoupon('NEOTECH10 (10% OFF)');
      setCouponError(null);
    } else if (normalized === 'TECHNOVA30') {
      setDiscountPercent(30);
      setAppliedCoupon('TECHNOVA30 (30% OFF)');
      setCouponError(null);
    } else {
      setCouponError('COUPON_CODE_INVALID: UNRECOGNIZED SIGNATURE_SCHEME');
    }
  };

  const executeCheckout = () => {
    setCheckoutStatus('processing');
    setTimeout(() => {
      setCheckoutStatus('success');
    }, 2000);
  };

  const handleResetCheckoutAndClear = () => {
    onClearCart();
    setCheckoutStatus('idle');
    setAppliedCoupon(null);
    setDiscountPercent(0);
    setCouponCode('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden" id="cart-drawer-overlay">
          {/* Backdrop screen shade */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950"
          />

          {/* Sliding panel content */}
          <div className="absolute inset-y-0 right-0 flex max-w-full pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
              className="w-screen max-w-md border-l border-cyan-950/40 bg-cyber-dark p-6 shadow-2xl flex flex-col justify-between"
              id="cart-drawer-panel"
            >
              {/* Header Title Section */}
              <div className="flex items-center justify-between border-b border-cyan-950/30 pb-4">
                <div className="flex items-center space-x-2">
                  <ShoppingBag className="h-5 w-5 text-cyan-400 animate-pulse" />
                  <h2 className="font-display text-base font-bold text-white tracking-wide uppercase font-sans">
                    Shopping Cart
                  </h2>
                </div>
                <button
                  onClick={onClose}
                  className="rounded-lg p-1.5 text-slate-400 hover:text-cyan-400 hover:bg-slate-900 transition-colors"
                  aria-label="Close Cart"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {checkoutStatus === 'success' ? (
                /* Animated Checkout Terminal Success Splash */
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center px-4 space-y-6"
                >
                  <div className="h-16 w-16 rounded-full bg-emerald-950/30 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.2)] animate-bounce">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  
                  <div className="space-y-1.5">
                    <h3 className="font-display text-lg font-bold text-white">Order Processed!</h3>
                    <p className="text-[11px] text-slate-400 leading-normal max-w-xs mx-auto">
                      Your high-powered order has been received, authenticated, and scheduled for priority packaging.
                    </p>
                  </div>

                  {/* Terminal Receipts info */}
                  <div className="w-full rounded-lg border border-cyan-500/20 bg-slate-950 text-left p-4 font-mono text-[9px] space-y-2 max-w-sm">
                    <div className="text-cyan-400 flex items-center gap-1">
                      <Terminal className="h-3 w-3" />
                      <span>trans_authorized_ledger: ok</span>
                    </div>
                    <div className="text-slate-500">-------------------------------------</div>
                    <div className="flex justify-between text-slate-400">
                      <span>SIGNATURE RECORD:</span>
                      <span className="text-white select-all">TN-TX-{(Math.random() * 1000000).toFixed(0)}</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>SECURED CHANNELS:</span>
                      <span className="text-white">AE256 ENCRYPTED</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>EST. ARRIVAL:</span>
                      <span className="text-cyan-400">CARGO DROP [3 BUSINESS DAYS]</span>
                    </div>
                  </div>

                  <button
                    onClick={handleResetCheckoutAndClear}
                    className="w-full rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-2.5 text-xs transition-colors shadow-[0_0_15px_rgba(6,182,212,0.25)] cursor-pointer"
                  >
                    Return to Store
                  </button>
                </motion.div>
              ) : checkoutStatus === 'processing' ? (
                /* Processing Spinner HUD */
                <div className="flex-1 flex flex-col items-center justify-center space-y-4">
                  <div className="relative flex items-center justify-center">
                    <div className="h-12 w-12 rounded-full border-2 border-cyan-500/10 border-t-cyan-400 animate-spin" />
                  </div>
                  <div className="text-center space-y-1 font-mono text-[10px]">
                    <p className="text-cyan-400 font-bold uppercase tracking-wider animate-pulse">AUTHORIZING PACKET LEDGER</p>
                    <p className="text-slate-500">Securing blockchain transaction lines...</p>
                  </div>
                </div>
              ) : cartItems.length === 0 ? (
                /* Empty Cart screen state */
                <div className="flex-1 flex flex-col items-center justify-center text-center py-12 px-6 space-y-4">
                  <div className="h-14 w-14 rounded-full border border-slate-900 bg-slate-950/40 text-slate-500 flex items-center justify-center">
                    <ShoppingBag className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-display text-sm font-bold text-slate-300">Your Cart is Empty</h3>
                    <p className="text-[10px] text-slate-500 max-w-xs mx-auto leading-normal mt-1">
                      Load tactical devices or power configurations to construct your ultimate production workflow.
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="rounded-lg border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 px-4 py-2 text-xs font-semibold tracking-wide transition-all cursor-pointer"
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                /* Cart Items List */
                <div className="flex-1 flex flex-col overflow-hidden">
                  <div className="flex-1 overflow-y-auto py-4 space-y-3 pr-1">
                    {cartItems.map((item, idx) => (
                      <motion.div
                        key={`${item.product.id}-${idx}`}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: 50 }}
                        className="flex items-center space-x-3 rounded-lg border border-slate-900 bg-slate-950/30 p-2.5"
                      >
                        {/* Image */}
                        <img 
                          referrerPolicy="no-referrer"
                          src={item.product.image} 
                          alt={item.product.name} 
                          className="h-12 w-12 rounded object-cover border border-slate-800 shrink-0"
                        />

                        {/* Middle metadata details */}
                        <div className="flex-1 space-y-0.5">
                          <h4 className="font-display text-[11px] font-bold text-white line-clamp-1 leading-tight">
                            {item.product.name}
                          </h4>
                          
                          {/* Specs breakdown label (if spec adjustments are detailed) */}
                          {item.selectedSpecs && (
                            <p className="text-[8px] font-mono text-cyan-400">
                              {Object.values(item.selectedSpecs).filter(Boolean).join(' / ')}
                            </p>
                          )}

                          <p className="text-[10px] font-mono font-semibold text-cyan-400">
                            ${(item.product.price * item.quantity).toFixed(2)}
                          </p>
                        </div>

                        {/* Increment widgets */}
                        <div className="flex items-center space-x-1.5 bg-slate-950/80 border border-slate-800 rounded-md px-1.5 py-1">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 'sub')}
                            className="text-slate-500 hover:text-cyan-400 p-0.5"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="font-mono text-xs text-slate-200 min-w-[12px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, 'add')}
                            className="text-slate-500 hover:text-cyan-300 p-0.5"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        {/* Eliminate item entirely */}
                        <button
                          onClick={() => onRemoveItem(item.product.id)}
                          className="p-1.5 text-slate-600 hover:text-rose-400 hover:bg-slate-900 rounded"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </motion.div>
                    ))}
                  </div>

                  {/* Summary math block & Coupons */}
                  <div className="border-t border-cyan-950/40 pt-4 space-y-4">
                    {/* Coupon Input Form Box */}
                    <form onSubmit={handleApplyCoupon} className="flex gap-2">
                      <div className="relative flex-1">
                        <input
                          type="text"
                          value={couponCode}
                          onChange={(e) => {
                            setCouponCode(e.target.value);
                            setCouponError(null);
                          }}
                          placeholder="Try code: TECHNOVA30"
                          className="w-full rounded-lg border border-slate-800 bg-slate-950/60 px-3 py-1.5 pl-8 text-xs text-slate-200 placeholder-slate-600 focus:border-cyan-500/20"
                        />
                        <Tag className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
                      </div>
                      <button
                        type="submit"
                        className="rounded border border-cyan-500/20 bg-cyan-950/20 text-cyan-400 hover:bg-cyan-500 hover:text-slate-950 hover:border-cyan-400 px-3 text-xs font-semibold cursor-pointer"
                      >
                        Apply
                      </button>
                    </form>

                    {couponError && (
                      <p className="text-[8px] font-mono text-rose-400 mt-0.5">{couponError}</p>
                    )}
                    {appliedCoupon && (
                      <p className="text-[9px] font-mono text-emerald-400 bg-emerald-950/20 border border-emerald-500/10 rounded px-2 py-0.5 inline-block">
                        PROMO_AUTHORIZED_SUCCESS: {appliedCoupon}
                      </p>
                    )}

                    {/* Cost sheet listings */}
                    <div className="space-y-1.5 border-b border-cyan-950/30 pb-3 font-mono text-[10px] text-slate-400">
                      <div className="flex justify-between">
                        <span>SUB-TOTAL:</span>
                        <span className="text-slate-200">${subtotal.toFixed(2)}</span>
                      </div>
                      {discountAmount > 0 && (
                        <div className="flex justify-between text-emerald-500">
                          <span>SYSTEM DISCOUNT:</span>
                          <span>-${discountAmount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between">
                        <span>ESTIMATED DELIVERY FEE:</span>
                        <span className="text-slate-200">{shipping === 0 ? 'FREE OVER $500' : `$${shipping.toFixed(2)}`}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>LEGAL SALES TAX (8%):</span>
                        <span className="text-slate-200">${tax.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Grand Total */}
                    <div className="flex items-center justify-between">
                      <span className="font-display text-xs font-bold text-slate-400">ESTIMATED TOTAL DUE</span>
                      <span className="font-mono text-base font-extrabold text-cyan-400 cyber-glow-cyan">
                        ${grandTotal.toFixed(2)}
                      </span>
                    </div>

                    {/* Checkout Trigger */}
                    <div className="space-y-2">
                      <button
                        onClick={executeCheckout}
                        className="w-full rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold py-3 text-xs transition-all shadow-[0_0_20px_rgba(6,182,212,0.35)] flex items-center justify-center space-x-1.5 cursor-pointer font-sans"
                      >
                        <CreditCard className="h-4 w-4" />
                        <span>Authorize Secure Checkout</span>
                      </button>
                      
                      <div className="flex items-center justify-center space-x-1.5 text-[9px] text-slate-500">
                        <ShieldCheck className="h-3.5 w-3.5 text-cyan-400/50" />
                        <span>BLOCKCHAIN-SECURE 256-BIT ENCRYPTION ACTIVE</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
