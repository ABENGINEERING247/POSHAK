import React from 'react';
import { ShoppingCart, Search, User, Menu } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

export default function Navbar({ cartCount, onCartClick }: NavbarProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-morphism luxury-shadow px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Menu className="w-6 h-6 md:hidden cursor-pointer" />
          <div className="hidden md:flex items-center gap-6 text-sm font-display tracking-widest uppercase font-medium">
            <a href="#" className="hover:text-brand-accent transition-colors">Brands</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Collections</a>
            <a href="#" className="hover:text-brand-accent transition-colors">Bridal</a>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-3xl font-serif italic tracking-tighter cursor-pointer">Poshak</h1>
          <p className="text-[10px] font-display uppercase tracking-[0.3em] opacity-60">Pakistani Legacy</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-2 border-b border-ink/20 pb-1">
            <Search className="w-4 h-4 opacity-50" />
            <input 
              type="text" 
              placeholder="Search fabrics..." 
              className="bg-transparent text-xs focus:outline-none w-32"
            />
          </div>
          <User className="w-5 h-5 cursor-pointer hover:text-brand-accent transition-colors" />
          <button 
            onClick={onCartClick}
            className="relative p-2 hover:bg-brand-primary/10 rounded-full transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  className="absolute -top-1 -right-1 bg-brand-accent text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </nav>
  );
}
