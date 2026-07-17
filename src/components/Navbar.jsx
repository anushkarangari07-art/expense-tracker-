import React from 'react';
import { PiggyBank, Database } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-card-border px-6 py-4 md:px-12 flex items-center justify-between rounded-b-2xl">
      <div className="flex items-center gap-3">
        <div className="bg-accent/15 p-2 rounded-xl border border-accent/30 text-accent shadow-[0_0_15px_rgba(91,140,255,0.2)] animate-pulse">
          <PiggyBank className="w-6 h-6" />
        </div>
        <div>
          <h1 className="font-heading text-xl md:text-2xl font-extrabold tracking-tight text-white m-0 leading-none">
            Fin<span className="text-accent">Flow</span>
          </h1>
          <p className="text-[10px] text-zinc-400 font-sans tracking-wide uppercase mt-1">Glassmorphic Expense Tracker</p>
        </div>
      </div>
      
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-zinc-400 font-sans">
        <Database className="w-3.5 h-3.5 text-accent" />
        <span>Local Storage Synced</span>
      </div>
    </header>
  );
}
