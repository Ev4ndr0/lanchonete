'use client';

import { Search, Bell, User, HelpCircle, Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { useState, useEffect } from 'react';

export function DashboardHeader() {
  const { user } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <header className="h-20 border-b border-white/5 bg-[#121214]/50 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-8 w-full">
      {/* Search Bar - Simulated Rocketseat style */}
      <div className="relative w-full max-w-md group hidden md:block">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8a8b3] group-focus-within:text-[#8257e5] transition-colors" />
        <Input 
          placeholder="Busque por produtos ou vendas..."
          className="bg-[#121214] border-white/10 pl-11 h-11 focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-sm text-[#e1e1e6]"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-1.5 opacity-40 group-focus-within:opacity-0 transition-opacity">
           <span className="text-[11px] px-1.5 py-0.5 rounded border border-white/20 text-[#a8a8b3]">/</span>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-4 ml-auto">
        <div className="flex items-center gap-2 border-r border-white/10 pr-4">
          <Button variant="ghost" size="icon" className="text-[#a8a8b3] hover:text-[#e1e1e6] hover:bg-white/5 group relative">
            <Bell className="h-5 w-5" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#8257e5] rounded-full border-2 border-[#121214]" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#a8a8b3] hover:text-[#e1e1e6] hover:bg-white/5">
            <HelpCircle className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="text-[#a8a8b3] hover:text-[#e1e1e6] hover:bg-white/5">
            <Settings className="h-5 w-5" />
          </Button>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-3 pl-2">
           <div className="flex flex-col items-end hidden sm:flex">
             <span className="text-sm font-semibold text-[#e1e1e6]">{mounted ? user.name : 'Carregando...'}</span>
             <span className="text-[10px] text-[#8257e5] font-bold uppercase tracking-wider">Membro Premium</span>
           </div>
           <Button variant="ghost" className="p-0 h-10 w-10 rounded-full overflow-hidden border-2 border-white/5 hover:border-[#8257e5] transition-all">
             <div className="w-full h-full bg-[#202024] flex items-center justify-center text-sm font-bold text-[#8257e5]">
               {mounted ? user.name?.charAt(0) : 'U'}
             </div>
           </Button>
        </div>
      </div>
    </header>
  );
}
