import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { MenuItem } from '../data/menu';

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQuantity, 
  onRemove,
  onCheckout
}) => {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 500 ? 0 : 49;
  const total = subtotal + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-stone-50 z-[101] shadow-2xl flex flex-col border-l border-stone-200"
          >
            <div className="p-6 border-b border-stone-200 bg-white flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-yellow rounded-xl flex items-center justify-center">
                  <ShoppingBag size={20} className="text-stone-900" />
                </div>
                <h2 className="text-2xl uppercase italic">Your Bag</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2.5 bg-stone-100 hover:bg-stone-200 rounded-xl transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center">
                  <div className="w-20 h-20 bg-stone-100 rounded-[32px] flex items-center justify-center mb-6 border border-stone-200 text-stone-300">
                    <ShoppingBag size={40} />
                  </div>
                  <p className="text-xl font-black uppercase italic mb-2">Bag is empty</p>
                  <p className="text-stone-500 mb-8 font-medium">Looks like you haven't added any cravings yet.</p>
                  <button onClick={onClose} className="mc-button">Browse Menu</button>
                </div>
              ) : (
                items.map((item) => (
                  <motion.div 
                    layout
                    key={item.id} 
                    className="flex gap-4 p-4 bg-white border border-stone-200 rounded-[24px] group"
                  >
                    <div className="w-20 h-20 rounded-2xl overflow-hidden bg-stone-100 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h4 className="font-black uppercase text-sm truncate">{item.name}</h4>
                        <button 
                          onClick={() => onRemove(item.id)}
                          className="text-stone-400 hover:text-brand-red transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <p className="text-brand-red font-black text-sm mb-3 italic">₱{item.price}.00</p>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center bg-stone-100 rounded-xl p-0.5 border border-stone-200">
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            className="p-1.5 hover:bg-white rounded-lg transition-colors disabled:opacity-30"
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="w-8 text-center font-black text-xs">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            className="p-1.5 hover:bg-white rounded-lg transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {items.length > 0 && (
              <div className="p-6 border-t border-stone-200 bg-white">
                <div className="space-y-3 mb-6 font-bold text-xs uppercase tracking-widest text-stone-500">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-stone-900">₱{subtotal}.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="flex items-center gap-2 font-black italic">
                       Delivery Fee 
                       {deliveryFee === 0 && <span className="bg-green-100 text-green-600 px-2 py-0.5 rounded italic">Free</span>}
                    </span>
                    <span className="text-stone-900">₱{deliveryFee}.00</span>
                  </div>
                  <div className="flex justify-between text-2xl border-t border-stone-200 pt-5 text-stone-900">
                    <span className="italic font-black">Total</span>
                    <span className="text-brand-red italic font-black">₱{total}.00</span>
                  </div>
                </div>
                <button 
                  onClick={onCheckout}
                  className="mc-button w-full text-sm h-16"
                >
                  Confirm Order
                  <ArrowRight size={20} />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
