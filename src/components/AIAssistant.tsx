import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight, MessageCircle, X, Zap } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface AIAssistantProps {
  onSuggest: (itemId: string | any) => void;
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ onSuggest }) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [query, setQuery] = React.useState('');
  const [response, setResponse] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);

  const quickCravings = [
    { label: 'Something Spicy 🌶️', query: 'I want something spicy and crispy' },
    { label: 'Hungry for Beef 🍔', query: 'I am really hungry, give me something big' },
    { label: 'Cold Treat 🍦', query: 'I want a sweet dessert to cool down' },
  ];

  const handleSearch = async (customQuery?: string) => {
    const activeQuery = customQuery || query;
    if (!activeQuery) return;
    
    setIsLoading(true);
    setResponse('');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const systemInstruction = `
        You are Mac, the friendly AI assistant for McOrder fast food.
        Help users decide what to eat based on their cravings.
        Available menu: Big Mac (P185), Quarter Pounder (P195), Chicken McDo (P135), McNuggets (P125), Fries (P75), Coke Float (P55), Apple Pie (P39), Hot Fudge Sundae (P49).
        Keep answers short (max 2 sentences) and appetizing.
        Always recommend one of the listed items clearly.
      `;
      
      const result = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: activeQuery,
        config: { systemInstruction }
      });
      
      setResponse(result.text || "How about a Big Mac? It's our all-time favorite!");
    } catch (err) {
      setResponse("I couldn't think of anything right now. How about a Big Mac?");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-[60]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="absolute bottom-20 right-0 w-[400px] bg-white rounded-[32px] shadow-2xl border border-stone-200 overflow-hidden"
          >
            <div className="p-5 bg-brand-yellow font-black flex items-center justify-between uppercase tracking-widest text-[11px]">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-stone-900 rounded-lg flex items-center justify-center text-brand-yellow">
                  <Sparkles size={16} fill="currentColor" />
                </div>
                Ask Mac Assistant
              </div>
              <button 
                onClick={() => setIsOpen(false)} 
                className="p-1.5 bg-white/20 hover:bg-white/40 rounded-lg transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            
            <div className="p-6 h-[400px] overflow-y-auto bg-stone-50 flex flex-col gap-4 scroll-smooth">
              <div className="bg-white p-4 rounded-3xl rounded-tl-none text-xs shadow-sm border border-stone-200 font-medium leading-relaxed">
                Hey there! Craving something specific? I can help you find the perfect meal from our menu. 🍟
              </div>
              
              <div className="grid gap-2 mb-2">
                {quickCravings.map((craving, i) => (
                  <button 
                    key={i}
                    onClick={() => handleSearch(craving.query)}
                    className="text-[10px] font-black uppercase tracking-widest bg-white border border-stone-200 p-3 rounded-2xl hover:border-brand-red transition-all flex items-center justify-between group"
                  >
                    <span className="flex items-center gap-2">
                       <Zap size={12} className="text-brand-yellow group-hover:text-brand-red transition-colors" />
                      {craving.label}
                    </span>
                    <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
              
              {isLoading && (
                <div className="flex gap-2 p-3 self-start bg-white rounded-2xl px-5 shadow-sm border border-stone-200">
                  <div className="w-2 h-2 bg-brand-red rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-brand-red rounded-full animate-bounce [animation-delay:0.2s]" />
                  <div className="w-2 h-2 bg-brand-red rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              )}
              
              {response && (
                <motion.div 
                  initial={{ opacity: 0, x: 10, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  className="bg-brand-red text-white p-4 rounded-[24px] rounded-br-none text-xs ml-8 shadow-xl font-medium leading-relaxed italic"
                >
                  {response}
                </motion.div>
              )}
            </div>
            
            <div className="p-4 border-t border-stone-200 bg-white flex gap-2">
              <input 
                type="text" 
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Suggest something spicy..." 
                className="flex-1 text-xs outline-none bg-stone-100 p-4 rounded-2xl font-medium border border-transparent focus:border-stone-200 transition-all"
              />
              <button 
                onClick={handleSearch}
                className="bg-stone-900 text-brand-yellow p-4 rounded-2xl hover:scale-105 active:scale-95 transition-all shadow-lg"
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-brand-red text-brand-yellow rounded-full shadow-lg flex items-center justify-center border-4 border-white overflow-hidden relative group"
      >
        <div className="absolute inset-0 bg-brand-yellow/10 opacity-0 group-hover:opacity-100 transition-opacity" />
        <MessageCircle size={28} />
        <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 border-2 border-white rounded-full" />
      </motion.button>
    </div>
  );
};

