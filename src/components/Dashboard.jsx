import React from 'react';
import { PlusCircle, DollarSign, ListCollapse, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Dashboard({ expenses, onAddClick }) {
  const totalExpenses = expenses.reduce((sum, exp) => sum + Number(exp.amount), 0);
  const totalCount = expenses.length;

  // Find category with highest spend
  const categoryTotals = expenses.reduce((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  let highestCategory = 'None';
  let highestAmount = 0;
  Object.entries(categoryTotals).forEach(([cat, val]) => {
    if (val > highestAmount) {
      highestAmount = val;
      highestCategory = cat;
    }
  });

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Total Expenses Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="glass-panel p-6 rounded-2xl md:col-span-2 relative overflow-hidden flex flex-col justify-between min-h-[160px]"
      >
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-accent/10 rounded-full blur-2xl pointer-events-none" />
        <div>
          <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium mb-2">
            <DollarSign className="w-4 h-4 text-accent" />
            <span>Total Expenditure</span>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-black text-white tracking-tight">
            ${totalExpenses.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </h2>
        </div>
        <div className="mt-4 flex items-center justify-between border-t border-white/5 pt-4">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 text-xs text-zinc-400">
              <ListCollapse className="w-3.5 h-3.5" />
              <span>{totalCount} {totalCount === 1 ? 'item' : 'items'}</span>
            </div>
            {highestAmount > 0 && (
              <div className="flex items-center gap-1.5 text-xs text-zinc-400">
                <TrendingUp className="w-3.5 h-3.5 text-accent" />
                <span>Peak: <strong className="text-zinc-200">{highestCategory}</strong></span>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Action Card with Add Expense Button */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="glass-panel p-6 rounded-2xl flex flex-col justify-between min-h-[160px]"
      >
        <div>
          <h3 className="font-heading text-lg font-bold text-white mb-1">Track Spending</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Record your daily expenses to visualize habits and optimize your monthly budget.
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.02, boxShadow: '0 0 20px rgba(91, 140, 255, 0.4)' }}
          whileTap={{ scale: 0.98 }}
          onClick={onAddClick}
          className="w-full mt-4 flex items-center justify-center gap-2 bg-accent hover:bg-accent/90 text-white font-heading font-semibold py-3 px-4 rounded-xl cursor-pointer transition-colors shadow-lg shadow-accent/25"
        >
          <PlusCircle className="w-5 h-5" />
          <span>Add New Expense</span>
        </motion.button>
      </motion.div>
    </div>
  );
}
