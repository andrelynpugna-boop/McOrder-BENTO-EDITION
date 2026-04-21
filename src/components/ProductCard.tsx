import React from 'react';
import { motion } from 'motion/react';
import { Plus, ShoppingCart, Star } from 'lucide-react';
import { MenuItem } from '../data/menu';

interface ProductCardProps {
  item: MenuItem;
  onSelect: (item: MenuItem) => void;
  onAddToCart: (item: MenuItem) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ item, onSelect, onAddToCart }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      whileHover={{ y: -8 }}
      onClick={() => onSelect(item)}
      className="bg-white rounded-[32px] overflow-hidden border border-stone-200 group cursor-pointer flex flex-col h-full hover:border-brand-red transition-all"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-50">
        <img 
          src={item.image} 
          alt={item.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
          referrerPolicy="no-referrer"
        />
        {item.bestSeller && (
          <div className="absolute top-4 left-4 bg-[#DB0007] text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center gap-1 shadow-lg">
            🔥 Hot Now
          </div>
        )}
      </div>
      
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-2">
          <p className="text-[10px] uppercase font-black text-stone-400 tracking-widest mb-1">{item.category}</p>
          <h3 className="text-lg leading-tight uppercase font-black group-hover:text-brand-red transition-colors">{item.name}</h3>
        </div>
        <p className="text-xs text-stone-500 mb-6 line-clamp-2 font-medium">
          {item.description}
        </p>
        
        <div className="mt-auto flex items-center justify-between gap-4">
          <span className="font-black text-xl tracking-tighter italic">₱{item.price}.00</span>
          <button 
            onClick={(e) => { e.stopPropagation(); onAddToCart(item); }}
            className="p-3 bg-stone-100 rounded-2xl group-hover:bg-brand-yellow transition-colors"
          >
            <Plus size={20} className="text-stone-900" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};
