import React, { useState } from 'react';
import { Edit3, Trash2, Search, Filter, Utensils, Plane, ShoppingBag, Receipt, HelpCircle, XCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORY_META = {
  Food: { icon: Utensils, color: '#FF9F43', bg: 'rgba(255, 159, 67, 0.12)', border: 'rgba(255, 159, 67, 0.25)' },
  Travel: { icon: Plane, color: '#00D2FC', bg: 'rgba(0, 210, 252, 0.12)', border: 'rgba(0, 210, 252, 0.25)' },
  Shopping: { icon: ShoppingBag, color: '#E84118', bg: 'rgba(232, 65, 24, 0.12)', border: 'rgba(232, 65, 24, 0.25)' },
  Bills: { icon: Receipt, color: '#9C88FF', bg: 'rgba(156, 136, 255, 0.12)', border: 'rgba(156, 136, 255, 0.25)' },
  Other: { icon: HelpCircle, color: '#5B8CFF', bg: 'rgba(91, 140, 255, 0.12)', border: 'rgba(91, 140, 255, 0.25)' }
};

export default function ExpenseList({ expenses, onEdit, onDelete, activeCategory, onCategoryChange }) {
  const [searchQuery, setSearchQuery] = useState('');

  // Get matching config or default to Other
  const getCategoryMeta = (cat) => {
    return CATEGORY_META[cat] || CATEGORY_META.Other;
  };

  // Filter and sort expenses (newest date first, then newest id if dates are equal)
  const filteredExpenses = expenses
    .filter((exp) => {
      const matchesCategory = activeCategory ? exp.category === activeCategory : true;
      const matchesSearch = exp.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="glass-panel p-6 rounded-2xl">
      {/* Header controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <h3 className="font-heading text-lg font-bold text-white mb-1">Recent Transactions</h3>
          <p className="text-xs text-zinc-400 font-sans">Detailed list of your expenditures.</p>
        </div>

        {/* Search and Category Filter Dropdown */}
        <div className="flex items-center gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative flex-1 md:w-60">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Search expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 glass-input text-xs font-sans"
            />
          </div>

          {/* Category Filter Select */}
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-500" />
            <select
              value={activeCategory || ''}
              onChange={(e) => onCategoryChange(e.target.value || null)}
              className="pl-8 pr-8 py-2 glass-input text-xs font-sans appearance-none cursor-pointer w-32 md:w-36"
            >
              <option value="" className="bg-[#121212] text-white">All Categories</option>
              {Object.keys(CATEGORY_META).map((cat) => (
                <option key={cat} value={cat} className="bg-[#121212] text-white">
                  {cat}
                </option>
              ))}
            </select>
            <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400 text-[8px]">
              ▼
            </div>
          </div>
        </div>
      </div>

      {/* Transaction List */}
      <div className="max-h-[380px] overflow-y-auto pr-1">
        <AnimatePresence initial={false}>
          {filteredExpenses.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 flex flex-col items-center justify-center text-zinc-500"
            >
              <XCircle className="w-10 h-10 text-zinc-600 mb-2" />
              <p className="text-sm font-medium font-heading">No transactions found</p>
              <p className="text-xs text-zinc-600 font-sans mt-1">Try tweaking filters or add a new record.</p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {filteredExpenses.map((exp) => {
                const meta = getCategoryMeta(exp.category);
                const IconComponent = meta.icon;

                return (
                  <motion.div
                    key={exp.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                    className="flex items-center justify-between p-3.5 rounded-xl border border-white/5 bg-white/2 hover:bg-white/4 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      {/* Category Icon Badge */}
                      <div 
                        className="p-2.5 rounded-xl border flex items-center justify-center"
                        style={{ 
                          backgroundColor: meta.bg, 
                          borderColor: meta.border, 
                          color: meta.color 
                        }}
                      >
                        <IconComponent className="w-4 h-4" />
                      </div>
                      
                      {/* Text info */}
                      <div>
                        <h4 className="text-sm font-bold text-white leading-tight font-heading">{exp.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-zinc-500 bg-white/5 px-2 py-0.5 rounded border border-white/5 font-sans">
                            {exp.category}
                          </span>
                          <span className="text-[10px] text-zinc-500 font-sans">
                            {new Date(exp.date).toLocaleDateString(undefined, { 
                              month: 'short', 
                              day: 'numeric', 
                              year: 'numeric',
                              timeZone: 'UTC' // Prevent offset mismatches
                            })}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Amount & Actions */}
                    <div className="flex items-center gap-4">
                      <span className="font-heading text-sm font-bold text-white">
                        -${Number(exp.amount).toFixed(2)}
                      </span>
                      
                      <div className="flex items-center gap-1.5">
                        {/* Edit Button */}
                        <button
                          onClick={() => onEdit(exp)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-accent/10 border border-white/5 hover:border-accent/20 text-zinc-400 hover:text-accent transition-all cursor-pointer"
                          title="Edit transaction"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Delete Button */}
                        <button
                          onClick={() => onDelete(exp.id)}
                          className="p-1.5 rounded-lg bg-white/5 hover:bg-rose-500/10 border border-white/5 hover:border-rose-500/20 text-zinc-400 hover:text-rose-400 transition-all cursor-pointer"
                          title="Delete transaction"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
