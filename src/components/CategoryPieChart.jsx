import React from 'react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { motion } from 'framer-motion';

const CATEGORY_COLORS = {
  Food: '#FF9F43',     // Warm Orange
  Travel: '#00D2FC',   // Bright Cyan
  Shopping: '#E84118', // Vivid Red/Coral
  Bills: '#9C88FF',    // Sleek Purple
  Other: '#5B8CFF'     // Accent Blue
};

export default function CategoryPieChart({ expenses, activeCategory, onCategorySelect }) {
  // Aggregate expenses by category
  const categoryData = expenses.reduce((acc, exp) => {
    const amount = Number(exp.amount) || 0;
    acc[exp.category] = (acc[exp.category] || 0) + amount;
    return acc;
  }, {});

  const totalAmount = Object.values(categoryData).reduce((sum, val) => sum + val, 0);

  const chartData = Object.entries(categoryData)
    .map(([name, value]) => ({
      name,
      value,
      color: CATEGORY_COLORS[name] || CATEGORY_COLORS.Other,
      percentage: totalAmount > 0 ? (value / totalAmount) * 100 : 0
    }))
    .filter(item => item.value > 0);

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-panel px-3 py-2 rounded-xl border border-white/10 text-xs shadow-lg">
          <p className="font-semibold text-white">{payload[0].name}</p>
          <p className="text-accent font-bold mt-0.5">
            ${payload[0].value.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.2 }}
      className="glass-panel p-6 rounded-2xl flex flex-col justify-between h-full"
    >
      <div>
        <h3 className="font-heading text-lg font-bold text-white mb-1">Expenses by Category</h3>
        <p className="text-xs text-zinc-400 mb-6">Visual breakdown of your allocations.</p>
      </div>

      {chartData.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-12 text-zinc-500">
          <div className="w-16 h-16 rounded-full bg-white/3 border border-dashed border-white/10 flex items-center justify-center mb-3">
            <span className="text-lg">📊</span>
          </div>
          <p className="text-sm font-medium">No expenses logged yet</p>
          <p className="text-xs text-zinc-600 mt-1">Add expenses to see the breakdown</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          {/* Recharts Pie Chart */}
          <div className="h-[200px] flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                  animationDuration={800}
                >
                  {chartData.map((entry, index) => (
                    <Cell 
                      key={`cell-${index}`} 
                      fill={entry.color} 
                      style={{ outline: 'none' }}
                      className="cursor-pointer transition-all duration-300 hover:opacity-80"
                      onClick={() => onCategorySelect(activeCategory === entry.name ? null : entry.name)}
                    />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            
            {/* Center Text inside Donut Chart */}
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Total</span>
              <span className="font-heading text-lg font-bold text-white mt-0.5">
                ${totalAmount > 1000 ? `${(totalAmount / 1000).toFixed(1)}k` : totalAmount.toFixed(0)}
              </span>
            </div>
          </div>

          {/* Detailed Legend with interactive selection */}
          <div className="flex flex-col gap-2.5">
            {chartData.map((item) => {
              const isSelected = activeCategory === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => onCategorySelect(isSelected ? null : item.name)}
                  className={`flex items-center justify-between p-2 rounded-xl transition-all border text-left cursor-pointer ${
                    isSelected
                      ? 'bg-accent/10 border-accent/30 text-white'
                      : activeCategory
                      ? 'bg-white/1 border-transparent text-zinc-500 opacity-60'
                      : 'bg-white/2 hover:bg-white/5 border-transparent text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span 
                      className="w-3 h-3 rounded-full flex-shrink-0" 
                      style={{ backgroundColor: item.color }} 
                    />
                    <span className="text-xs font-semibold">{item.name}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-bold font-sans">
                      ${item.value.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                    </div>
                    <div className="text-[10px] text-zinc-400 font-sans mt-0.5">
                      {item.percentage.toFixed(0)}%
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </motion.div>
  );
}
