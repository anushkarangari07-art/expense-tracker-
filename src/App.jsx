import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import CategoryPieChart from './components/CategoryPieChart';
import ExpenseList from './components/ExpenseList';
import ExpenseFormModal from './components/ExpenseFormModal';

const LOCAL_STORAGE_KEY = 'finflow_expenses';

const MOCK_EXPENSES = [
  { id: '1', title: 'Whole Foods Grocery', amount: 82.50, category: 'Food', date: '2026-07-15' },
  { id: '2', title: 'Uber Ride to Downtown', amount: 24.00, category: 'Travel', date: '2026-07-16' },
  { id: '3', title: 'Minimalist Mechanical Keyboard', amount: 120.00, category: 'Shopping', date: '2026-07-14' },
  { id: '4', title: 'Electric & Internet Bill', amount: 95.00, category: 'Bills', date: '2026-07-01' },
  { id: '5', title: 'Premium Coffee Beans', amount: 35.00, category: 'Food', date: '2026-07-17' },
];

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    try {
      const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.error("Failed to parse local storage expenses:", e);
    }
    // Seed sample data if empty
    return MOCK_EXPENSES;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingExpense, setEditingExpense] = useState(null);
  const [activeCategory, setActiveCategory] = useState(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const handleAddOrEditSubmit = (data) => {
    if (editingExpense) {
      // Edit mode
      setExpenses(prev =>
        prev.map(exp => (exp.id === editingExpense.id ? { ...exp, ...data } : exp))
      );
      setEditingExpense(null);
    } else {
      // Add mode
      const newExpense = {
        id: Date.now().toString(),
        ...data
      };
      setExpenses(prev => [newExpense, ...prev]);
    }
  };

  const handleEditClick = (expense) => {
    setEditingExpense(expense);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (id) => {
    setExpenses(prev => prev.filter(exp => exp.id !== id));
  };

  const handleAddClick = () => {
    setEditingExpense(null);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingExpense(null);
  };

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white flex flex-col font-sans selection:bg-accent/30 selection:text-white">
      {/* Top Navbar */}
      <Navbar />

      {/* Main Workspace */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 py-8 md:px-8 flex flex-col gap-6">
        {/* Dashboard showing total summary */}
        <Dashboard 
          expenses={expenses} 
          onAddClick={handleAddClick} 
        />

        {/* Workspace Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Pie Chart display */}
          <div className="lg:col-span-1 h-full">
            <CategoryPieChart
              expenses={expenses}
              activeCategory={activeCategory}
              onCategorySelect={setActiveCategory}
            />
          </div>

          {/* Expense Transaction list */}
          <div className="lg:col-span-2">
            <ExpenseList
              expenses={expenses}
              onEdit={handleEditClick}
              onDelete={handleDeleteClick}
              activeCategory={activeCategory}
              onCategoryChange={setActiveCategory}
            />
          </div>
        </div>
      </main>

      {/* Form Modal for CRUD actions */}
      <ExpenseFormModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleAddOrEditSubmit}
        editingExpense={editingExpense}
      />
    </div>
  );
}
