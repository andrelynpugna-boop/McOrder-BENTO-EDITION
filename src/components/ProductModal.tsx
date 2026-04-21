import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Plus, Minus, ShoppingCart } from 'lucide-react';
import { MenuItem } from '../data/menu';

interface ProductModalProps {
  item: MenuItem | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (item: MenuItem, addons: string[]) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ item, isOpen, onClose, onAddToCart }) => {
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);

  if (!item) return null;

  const addons = [
    { id: 'cheese', name: 'Extra Cheese', price: 20 },
    { id: 'bacon', name: 'Crispy Bacon', price: 35 },
    { id: 'dip', name: 'Special Dip', price: 15 },
  ];

  const handleToggleAddon = (id: string) => {
    setSelectedAddons(prev => 
      prev.includes(id) ? prev.filter(a => a !== id) : [...prev, id]
    );
  };

  const handleAdd = () => {
    onAddToCart(item, selectedAddons);
    onClose();
    // Reset state
    setQuantity(1);
    setSelectedAddons([]);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[40px] overflow-hidden shadow-2xl flex flex-col md:flex-row border border-stone-200"
          >
            <div className="w-full md:w-1/2 aspect-square md:aspect-auto bg-stone-50">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            
            <div className="flex-1 p-8 flex flex-col">
              <button 
                onClick={onClose}
                className="absolute top-6 right-6 p-2 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors z-20"
              >
                <X size={20} />
              </button>

              <div className="mb-6">
                <span className="mc-tag mb-3 block">Premium Selection</span>
                <h2 className="text-3xl mb-1 uppercase italic leading-tight">{item.name}</h2>
                <p className="text-brand-red font-black text-2xl italic tracking-tighter">₱{item.price}.00</p>
                <p className="text-stone-500 mt-6 text-xs font-medium leading-relaxed uppercase tracking-wider">{item.description}</p>
              </div>

              <div className="mb-8">
                <h4 className="font-black mb-4 uppercase text-[10px] tracking-[0.2em] text-stone-400">Customizations</h4>
                <div className="space-y-2">
                  {addons.map(addon => (
                    <label 
                      key={addon.id}
                      className="flex items-center justify-between p-4 rounded-2xl bg-stone-50 cursor-pointer hover:bg-brand-yellow/10 transition-colors border border-stone-200 has-[:checked]:border-brand-red has-[:checked]:bg-white"
                    >
                      <div className="flex items-center gap-3">
                        <input 
                          type="checkbox" 
                          className="accent-brand-red w-4 h-4"
                          checked={selectedAddons.includes(addon.id)}
                          onChange={() => handleToggleAddon(addon.id)}
                        />
                        <span className="font-black text-[11px] uppercase tracking-wider">{addon.name}</span>
                      </div>
                      <span className="text-[11px] font-black italic text-brand-red">+₱{addon.price}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-stone-100 flex items-center gap-4">
                <div className="flex items-center bg-stone-100 rounded-2xl p-1 h-14 border border-stone-200">
                  <button 
                    onClick={() => setQuantity(q => Math.max(1, q - 1))}
                    className="p-3 hover:bg-white rounded-xl transition-colors"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="w-10 text-center font-black text-lg">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(q => q + 1)}
                    className="p-3 hover:bg-white rounded-xl transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>
                <button 
                  onClick={handleAdd}
                  className="flex-1 mc-button h-14 text-[11px]"
                >
                  <ShoppingCart size={18} />
                  ADD TO BAG
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
