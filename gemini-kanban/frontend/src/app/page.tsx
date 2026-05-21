'use client';

import { Board } from '@/components/Board';
import { Layout } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex flex-col h-full bg-[#fcfcfc]">
      <header className="h-16 px-8 flex items-center justify-between bg-white border-b border-gray-100 shadow-sm z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#209dd7] rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-100">
            <Layout size={24} />
          </div>
          <h1 className="text-xl font-bold text-[#032147] tracking-tight">
            Gemini<span className="text-[#209dd7]">Kanban</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="h-8 w-[1px] bg-gray-100" />
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#ecad0a] flex items-center justify-center text-white text-xs font-bold">
              JD
            </div>
            <span className="text-sm font-semibold text-[#032147]">John Doe</span>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-hidden">
        <Board />
      </div>
      
      <footer className="h-8 px-8 flex items-center justify-between bg-white border-t border-gray-100 text-[10px] text-[#888888] font-medium">
        <div>&copy; 2026 Gemini Kanban MVP</div>
        <div className="flex gap-4 uppercase tracking-widest">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ecad0a]" />
            Active Board
          </span>
          <span className="flex items-center gap-1.5 text-[#209dd7]">
            Client Rendered
          </span>
        </div>
      </footer>
    </main>
  );
}
