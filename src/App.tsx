import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Menu } from './components/Menu';
import { Cart } from './components/Cart';
import { AIAssistant } from './components/AIAssistant';
import { menuItems, MenuItem } from './data/menu';
import { CheckCircle2, Ticket, MapPin, Phone, Instagram, Facebook, Twitter, Smartphone } from 'lucide-react';

interface CartItem extends MenuItem {
  quantity: number;
}

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setShowConfirmation(true);
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col">
      <Navbar 
        cartCount={cartCount} 
        onOpenCart={() => setIsCartOpen(true)}
        onNavigate={setCurrentPage}
      />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && !showConfirmation && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <Hero onStartOrder={() => setCurrentPage('menu')} />
              
              {/* Bento Promotions Section */}
              <section className="py-8 px-4 max-w-7xl mx-auto">
                <div className="grid md:grid-cols-12 gap-4">
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="md:col-span-8 bg-stone-900 p-10 rounded-[32px] text-white overflow-hidden relative group min-h-[300px] flex flex-col justify-center"
                  >
                    <div className="relative z-10">
                      <p className="text-brand-yellow font-black uppercase tracking-widest text-[10px] mb-4">New Reward System</p>
                      <h3 className="text-4xl mb-4 italic leading-tight">Free Coke Float <br/>On First Order</h3>
                      <p className="mb-8 opacity-60 max-w-xs text-sm font-medium leading-relaxed">Join 1M+ users getting exclusive rewards daily tracking via our mobile app.</p>
                      <button onClick={() => setCurrentPage('menu')} className="bg-white text-stone-900 px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-brand-yellow transition-colors">
                        Register Now
                      </button>
                    </div>
                    <div className="absolute right-[-20px] bottom-[-20px] text-[150px] opacity-10 rotate-12 grayscale select-none pointer-events-none">🥤</div>
                  </motion.div>
                  
                  <motion.div 
                    whileHover={{ y: -5 }}
                    className="md:col-span-4 bg-white border border-stone-200 p-8 rounded-[32px] flex flex-col justify-between"
                  >
                    <div>
                      <div className="w-12 h-12 bg-red-50 rounded-2xl flex items-center justify-center text-2xl mb-4">🎁</div>
                      <h3 className="text-2xl font-black uppercase italic leading-none mb-3">Surprise <br/>Deals</h3>
                      <p className="text-stone-500 font-medium text-sm">Valid for drive-thru and delivery only.</p>
                    </div>
                    <button onClick={() => setCurrentPage('menu')} className="mc-button w-full mt-8">View All Deals</button>
                  </motion.div>
                </div>
              </section>

              {/* Grid Section */}
              <Menu onAddToCart={addToCart} />

              {/* App Section in Bento Style */}
              <section className="py-8 px-4 max-w-7xl mx-auto mb-12">
                <div className="bg-white border border-stone-200 rounded-[40px] p-8 md:p-14 flex flex-col md:flex-row items-center gap-12 overflow-hidden relative group">
                  <div className="flex-1 relative z-10">
                    <h2 className="text-4xl md:text-5xl mb-6 uppercase italic leading-tight">Track Every <br/>Single Fry.</h2>
                    <p className="text-stone-500 font-medium mb-10 max-w-sm">Download the McOrder app for real-time GPS tracking and 15% off your next purchase.</p>
                    <div className="flex flex-wrap gap-4">
                       <div className="bg-stone-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest cursor-pointer hover:bg-brand-red transition-colors">App Store</div>
                       <div className="bg-stone-900 text-white px-6 py-3 rounded-2xl font-black text-[10px] uppercase tracking-widest cursor-pointer hover:bg-brand-red transition-colors">Play Store</div>
                    </div>
                  </div>
                  <div className="w-full md:w-1/3 aspect-square bg-stone-100 rounded-[32px] flex items-center justify-center border border-stone-200 group-hover:rotate-6 transition-transform duration-700">
                     <Smartphone size={80} className="text-stone-300" />
                  </div>
                </div>
              </section>
            </motion.div>
          )}

        {currentPage === 'menu' && !showConfirmation && (
          <motion.div
            key="menu-page"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="pt-24"
          >
            <Menu onAddToCart={addToCart} />
          </motion.div>
        )}

        {showConfirmation && (
          <motion.div
            key="confirmation"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="pt-40 pb-20 max-w-2xl mx-auto px-4 text-center"
          >
            <div className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-5xl mb-4 font-display">Order Successful!</h2>
            <p className="text-xl text-gray-500 mb-10">Your meal is being prepared with love and will arrive in approximately 15-20 minutes.</p>
            <div className="bg-gray-50 p-8 rounded-3xl mb-12 text-left border border-gray-100">
               <h4 className="font-bold mb-4 flex items-center gap-2">Order Details <span className="text-gray-300">#MC-82910</span></h4>
               <div className="space-y-2 text-sm">
                 <p className="flex justify-between"><span>Status</span> <span className="text-brand-red font-black uppercase">Preparing</span></p>
                 <p className="flex justify-between"><span>Delivery Address</span> <span className="font-bold">123 Makati Avenue, Philippines</span></p>
               </div>
            </div>
            <button 
              onClick={() => { setShowConfirmation(false); setCurrentPage('home'); }}
              className="mc-button mx-auto"
            >
              Back to Home
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      </main>

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <AIAssistant onSuggest={addToCart} />

      {/* Bento Status Footer */}
      <footer className="h-14 bg-white border-t border-stone-200 flex items-center justify-between px-6 text-[10px] font-black text-stone-500 uppercase tracking-[0.2em] z-[40]">
        <div className="flex gap-8 items-center italic">
          <span className="hover:text-stone-900 cursor-pointer">Track Order</span>
          <span className="hover:text-stone-900 cursor-pointer">Support</span>
          <span className="hover:text-stone-900 cursor-pointer hidden sm:inline">Nutrition</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 bg-brand-red rounded-full animate-pulse"></span>
          <span className="hidden md:inline">1,248 Orders currently being prepared near you</span>
          <span className="md:hidden">Live Updates Active</span>
        </div>
      </footer>
    </div>
  );
}

