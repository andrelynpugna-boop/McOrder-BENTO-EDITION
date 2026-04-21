import React from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, MapPin, Star, Zap, Clock } from 'lucide-react';

interface HeroProps {
  onStartOrder: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onStartOrder }) => {
  return (
    <section className="pt-24 pb-8 px-4 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-12 gap-4">
        {/* Main Bento Hero Cell */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:col-span-8 bg-brand-red rounded-[40px] p-8 md:p-14 text-white relative overflow-hidden flex flex-col justify-center min-h-[500px]"
        >
          <div className="relative z-10">
            <span className="mc-tag mb-6 block">Best Seller In PH 🇵🇭</span>
            <h1 className="text-5xl md:text-7xl font-black mb-6 leading-[0.9] tracking-tighter uppercase">
              Craving <br />
              Something <br />
              <span className="text-brand-yellow italic">Delicious?</span>
            </h1>
            <p className="text-lg opacity-80 mb-10 max-w-md font-medium italic">
              Experience the legendary flavors, now available for instant delivery across the metro.
            </p>
            <button onClick={onStartOrder} className="bg-brand-yellow text-stone-900 px-10 py-5 rounded-2xl font-black text-lg hover:scale-105 transition-transform shadow-2xl uppercase tracking-tighter flex items-center gap-3 w-fit">
              <Zap size={24} fill="currentColor" />
              Order Quick
            </button>
          </div>

          <div className="absolute right-[-40px] bottom-[-20px] w-1/2 opacity-20 lg:opacity-40 select-none pointer-events-none">
             <div className="text-[200px] md:text-[300px] leading-none transform rotate-12">🍔</div>
          </div>
          
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
        </motion.div>

        {/* Side Bento Cells */}
        <div className="lg:col-span-4 grid gap-4">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-brand-yellow rounded-[40px] p-8 flex flex-col justify-between"
          >
            <div>
              <h3 className="text-2xl font-black italic leading-none mb-3 uppercase">Special Bundle</h3>
              <p className="text-stone-800 font-bold text-sm">Chicken McDo + Float + Fries</p>
            </div>
            <div className="flex items-center justify-between mt-8">
              <span className="text-4xl font-black tracking-tighter italic">₱199</span>
              <button onClick={onStartOrder} className="bg-stone-900 text-white p-4 rounded-2xl shadow-lg hover:scale-110 transition-transform font-black text-xs uppercase tracking-widest">
                + Add
              </button>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white border border-stone-200 rounded-[40px] p-8 flex items-center gap-6"
          >
            <div className="w-14 h-14 bg-stone-100 rounded-2xl flex items-center justify-center text-3xl">📍</div>
            <div>
              <p className="text-[10px] text-stone-500 font-black uppercase tracking-widest mb-1">Nearest Branch</p>
              <p className="font-black text-stone-900 text-lg leading-tight uppercase">Paseo de Roxas (1.2km)</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
