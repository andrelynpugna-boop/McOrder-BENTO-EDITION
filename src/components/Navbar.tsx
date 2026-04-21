import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShoppingCart, Menu as MenuIcon, X, Search, MapPin, ChevronRight, Sparkles } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onOpenCart, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div 
          className="flex items-center gap-6 cursor-pointer group"
          onClick={() => onNavigate('home')}
        >
          <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center font-display text-2xl text-white font-black group-hover:rotate-12 transition-transform">
            M
          </div>
          <div className="hidden sm:flex flex-col">
            <span className="font-display font-black text-xl tracking-tighter leading-none">McOrder</span>
            <span className="text-[10px] uppercase font-bold text-stone-400 tracking-widest mt-0.5">Bento Edition</span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-8 font-black text-[11px] uppercase tracking-[0.15em] text-stone-500">
          <button onClick={() => onNavigate('home')} className="text-brand-red hover:text-brand-red transition-colors">Home</button>
          <button onClick={() => onNavigate('menu')} className="hover:text-stone-900 transition-colors">Menu</button>
          <button className="hover:text-stone-900 transition-colors">Deals</button>
          <button className="hover:text-stone-900 transition-colors">Locations</button>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden lg:flex bg-stone-100 px-4 py-1.5 rounded-full items-center gap-2 text-[10px] font-bold text-stone-600 uppercase tracking-wider border border-stone-200">
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
            <span>Delivering to: Makati City</span>
          </div>
          
          <button 
            className="relative p-2.5 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors text-stone-600"
            onClick={onOpenCart}
          >
            <ShoppingCart size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-brand-red text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          <button 
            className="md:hidden p-2.5 bg-stone-100 hover:bg-stone-200 rounded-xl text-stone-600"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={20} /> : <MenuIcon size={20} />}
          </button>
          <button 
            onClick={() => onNavigate('menu')}
            className="hidden md:flex mc-button py-2 px-6 h-10 text-[10px]"
          >
            ORDER NOW
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-20 left-0 right-0 bg-white border-b border-gray-100 p-4 md:hidden"
          >
            <div className="flex flex-col gap-4 font-semibold">
              <button 
                onClick={() => { onNavigate('home'); setIsMobileMenuOpen(false); }}
                className="p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between"
              >
                Home <ChevronRight size={16} />
              </button>
              <button 
                onClick={() => { onNavigate('menu'); setIsMobileMenuOpen(false); }}
                className="p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between"
              >
                Menu <ChevronRight size={16} />
              </button>
              <button className="p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between">
                Deals <ChevronRight size={16} />
              </button>
              <button className="p-4 hover:bg-gray-50 rounded-xl flex items-center justify-between">
                Locations <ChevronRight size={16} />
              </button>
              <button 
                onClick={() => { onNavigate('menu'); setIsMobileMenuOpen(false); }}
                className="mc-button w-full mt-4"
              >
                Order Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
