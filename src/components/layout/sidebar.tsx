'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  BarChart3,
  Menu,
  Archive,
  LogOut,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useStore } from '@/store/useStore';
import { useRouter } from 'next/navigation';
import { ModeToggle } from '@/components/mode-toggle';

const sidebarGroups = [
  {
    label: 'GERAL',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ]
  },
  {
    label: 'GERENCIAMENTO',
    items: [
      { name: 'Produtos', href: '/produtos', icon: Package },
      { name: 'PDV (Vendas)', href: '/vendas', icon: ShoppingCart },
      { name: 'Estoque', href: '/estoque', icon: Archive },
    ]
  },
  {
    label: 'RELATÓRIOS',
    items: [
      { name: 'Rel. de Vendas', href: '/relatorios', icon: BarChart3 },
    ]
  }
];

export function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(false); // Force re-render on mount for browser environment
    setMounted(true);
  }, []);

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  const brandingName = mounted ? (user.lanchoneteName || 'Lanchonete') : 'Lanchonete';

  return (
    <>
      {/* Mobile Trigger */}
      <div className="md:hidden p-4 border-b border-white/5 flex justify-between items-center bg-[#121214] shrink-0 sticky top-0 z-40">
        <h1 className="text-xl font-bold font-sans tracking-tight text-[#e1e1e6] flex items-center gap-2">
           <span className="text-[#8257e5]">🚀</span> {brandingName}
        </h1>
        <div className="flex items-center gap-2">
          <ModeToggle />
          <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="text-[#e1e1e6] hover:bg-white/5">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
      
      {/* Sidebar Container */}
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-64 bg-[#121214] border-r border-white/5 transform transition-transform duration-300 ease-in-out md:relative md:translate-x-0 flex flex-col shrink-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Header/Logo */}
        <div className="h-20 flex items-center justify-between px-6 shrink-0">
          <h1 className="text-xl font-bold tracking-tight text-[#e1e1e6] whitespace-nowrap overflow-hidden text-ellipsis flex items-center gap-2">
            <span className="text-[#8257e5]">🚀</span> {brandingName}
          </h1>
        </div>
        
        {/* Navigation Groups */}
        <div className="flex-1 py-4 flex flex-col gap-8 px-4 overflow-y-auto custom-scrollbar">
          {sidebarGroups.map((group) => (
            <div key={group.label} className="space-y-3">
              <h2 className="px-4 text-[10px] font-bold tracking-widest text-[#a8a8b3] uppercase">
                {group.label}
              </h2>
              <nav className="flex flex-col gap-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "flex items-center justify-between px-4 py-3 rounded-md transition-all duration-200 group relative",
                        isActive 
                          ? "bg-[#8257e5]/10 text-[#8257e5] font-semibold" 
                          : "text-[#a8a8b3] hover:text-[#e1e1e6] hover:bg-white/5"
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className={cn(
                          "h-5 w-5 transition-transform group-hover:scale-110",
                          isActive ? "text-[#8257e5]" : "text-[#a8a8b3] group-hover:text-[#e1e1e6]"
                        )} />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      {isActive && (
                        <div className="absolute left-0 w-1 h-6 bg-[#8257e5] rounded-r-full" />
                      )}
                      <ChevronRight className={cn(
                        "h-4 w-4 opacity-0 transition-all",
                        isActive ? "opacity-100 translate-x-0" : "group-hover:opacity-40 -translate-x-2 group-hover:translate-x-0"
                      )} />
                    </Link>
                  );
                })}
              </nav>
            </div>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="p-4 border-t border-white/5 bg-[#121214]/50 backdrop-blur-sm">
           <div className="flex items-center justify-between mb-4 px-2">
             <div className="flex items-center gap-2">
               <div className="w-8 h-8 rounded-full bg-[#8257e5] flex items-center justify-center text-xs font-bold text-white uppercase">
                 {user.name?.charAt(0) || 'U'}
               </div>
               <div className="flex flex-col">
                 <span className="text-xs font-semibold text-[#e1e1e6] truncate w-24">{user.name || 'Usuário'}</span>
                 <span className="text-[10px] text-[#a8a8b3]">Plano Pro</span>
               </div>
             </div>
             <ModeToggle />
           </div>
          <Button 
            variant="ghost" 
            onClick={handleLogout}
            className="w-full justify-start text-[#a8a8b3] hover:text-[#f75a68] hover:bg-[#f75a68]/10 gap-3 h-10 transition-colors"
          >
            <LogOut className="h-4 w-4" />
            <span className="text-sm">Sair do Sistema</span>
          </Button>
        </div>
      </div>
      
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
