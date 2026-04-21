import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { menuItems, categories, MenuItem } from '../data/menu';
import { ProductCard } from './ProductCard';
import { ProductModal } from './ProductModal';
import { Search, SlidersHorizontal } from 'lucide-react';

interface MenuProps {
  onAddToCart: (item: MenuItem, addons?: string[]) => void;
}

export const Menu: React.FC<MenuProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<MenuItem | null>(null);

  const filteredItems = menuItems.filter(item => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20 max-w-7xl mx-auto px-4">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
        <div>
          <h2 className="text-5xl mb-4">Our Menu</h2>
          <p className="text-gray-500 font-medium">Explore our delicious range of legendary fast food.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search cravings..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-gray-100 py-3 pl-12 pr-6 rounded-2xl w-full sm:w-64 outline-none focus:ring-2 ring-brand-yellow transition-all"
            />
          </div>
          <button className="flex items-center gap-2 bg-white border border-gray-200 px-6 py-3 rounded-2xl font-bold hover:bg-gray-50 transition-colors">
            <SlidersHorizontal size={20} />
            Filters
          </button>
        </div>
      </div>

      {/* Categories Toolbar */}
      <div className="flex flex-wrap items-center gap-4 mb-12">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex-1 min-w-[140px] px-6 py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all flex items-center justify-center gap-3 border ${
              activeCategory === cat.id 
                ? 'bg-brand-red text-white border-brand-red shadow-lg shadow-brand-red/20 scale-105' 
                : 'bg-white border-stone-200 text-stone-500 hover:border-brand-red hover:text-stone-900'
            }`}
          >
            <span className="text-xl">
              {cat.id === 'all' && '🍴'}
              {cat.id === 'deals' && '🎁'}
              {cat.id === 'burgers' && '🍔'}
              {cat.id === 'chicken' && '🍗'}
              {cat.id === 'drinks' && '🥤'}
              {cat.id === 'desserts' && '🍦'}
            </span>
            {cat.name.replace(/[^\w\s]/gi, '').trim()}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <motion.div 
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
      >
        <AnimatePresence mode='popLayout'>
          {filteredItems.map((item) => (
            <ProductCard 
              key={item.id} 
              item={item} 
              onSelect={setSelectedProduct}
              onAddToCart={(i) => onAddToCart(i)} 
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filteredItems.length === 0 && (
        <div className="py-20 text-center">
          <p className="text-xl text-gray-400 font-bold italic">No items found matching "{searchQuery}"</p>
        </div>
      )}

      <ProductModal 
        isOpen={!!selectedProduct}
        item={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={onAddToCart}
      />
    </section>
  );
};
