'use client';

import { useStore } from '@/store/useStore';
import { 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  AlertTriangle,
  ArrowRight,
  Plus,
  ArrowUpRight,
  ShoppingBag,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cn } from '@/lib/utils';

export default function DashboardPage() {
  const { products, sales, user } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  // Formatting currency helper
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  };

  // Calculando estatísticas
  const totalStock = products.reduce((acc, p) => acc + p.quantity, 0);
  const lowStockItems = products.filter(p => p.quantity > 0 && p.quantity <= 5).length;
  const totalSalesCount = sales.length;
  const revenueToday = sales.filter(s => {
    const today = new Date().toISOString().split('T')[0];
    return s.date.startsWith(today);
  }).reduce((acc, s) => acc + s.totalPrice, 0);

  const stats = [
    {
      title: 'Faturamento Hoje',
      value: formatCurrency(revenueToday),
      icon: TrendingUp,
      color: 'text-[#04d361]',
      bg: 'bg-[#04d361]/10',
      description: 'Receita do dia atual'
    },
    {
      title: 'Total em Estoque',
      value: totalStock.toString(),
      icon: Package,
      color: 'text-[#8257e5]',
      bg: 'bg-[#8257e5]/10',
      description: 'Volume total de itens'
    },
    {
      title: 'Itens em Alerta',
      value: lowStockItems.toString(),
      icon: AlertTriangle,
      color: 'text-[#f75a68]',
      bg: 'bg-[#f75a68]/10',
      description: 'Estoque abaixo do mínimo'
    },
    {
      title: 'Total de Vendas',
      value: totalSalesCount.toString(),
      icon: ShoppingBag,
      color: 'text-[#996dff]',
      bg: 'bg-[#996dff]/10',
      description: 'Pedidos realizados'
    },
  ];

  return (
    <div className="space-y-10">
      {/* Welcome Section */}
      <section className="relative overflow-hidden rounded-3xl bg-[#202024] p-8 md:p-12 border border-white/5 purple-glow transition-all hover:border-white/10 group">
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-[#e1e1e6]">
              Fala, <span className="text-[#8257e5]">{user.name}</span>! 👋
            </h1>
            <p className="text-[#a8a8b3] text-lg max-w-lg leading-relaxed">
              O gerenciamento da <span className="text-[#e1e1e6] font-semibold">{user.lanchoneteName}</span> nunca foi tão eficiente. Vamos vender?
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-[#8257e5] hover:bg-[#996dff] text-white rounded-xl shadow-lg shadow-[#8257e5]/20 font-bold transition-all hover:scale-105 active:scale-95 px-8 h-14">
              <Link href="/vendas"><Plus className="mr-2 h-5 w-5" /> Nova Venda</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/10 text-[#e1e1e6] hover:bg-white/10 rounded-xl px-8 h-14 bg-white/5">
              <Link href="/produtos">Produtos</Link>
            </Button>
          </div>
        </div>
        
        {/* Background Decorative Accent */}
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#8257e5]/10 blur-[120px] rounded-full group-hover:bg-[#8257e5]/15 transition-colors" />
      </section>

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-[#202024] border-white/5 overflow-hidden group hover:border-[#8257e5]/30 transition-all duration-500">
            <CardContent className="p-7">
              <div className="flex items-center justify-between mb-5">
                <div className={cn("p-3 rounded-2xl", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#a8a8b3] opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#a8a8b3] uppercase tracking-[0.2em]">{stat.title}</p>
                <h3 className="text-3xl font-extrabold text-[#e1e1e6] tracking-tight">{stat.value}</h3>
              </div>
              <p className="text-xs text-[#a8a8b3]/60 mt-5 border-t border-white/5 pt-4">
                 {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="grid gap-8 lg:grid-cols-3 pb-8">
         {/* Recent Sales List */}
         <Card className="lg:col-span-2 bg-[#202024] border-white/5 shadow-2xl">
            <CardHeader className="flex flex-row items-center justify-between border-b border-white/5 pb-6 px-8 py-7">
              <div>
                <CardTitle className="text-xl font-bold text-[#e1e1e6] flex items-center gap-3">
                   Vendas Recentes
                   <span className="text-[10px] bg-[#8257e5]/20 text-[#8257e5] px-2 py-0.5 rounded-full uppercase tracking-wider">Live</span>
                </CardTitle>
                <CardDescription className="text-[#a8a8b3] mt-1">Status em tempo real das operações</CardDescription>
              </div>
              <Button asChild variant="ghost" className="text-[#8257e5] hover:text-[#996dff] hover:bg-[#8257e5]/10 font-bold group">
                <Link href="/relatorios" className="flex items-center gap-2">
                  Ver histórico <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
            </CardHeader>
            <CardContent className="p-0">
               <div className="divide-y divide-white/5">
                  {sales.length > 0 ? (
                    sales.slice(-6).reverse().map((sale, i) => (
                      <div key={i} className="flex items-center justify-between p-6 hover:bg-white/[0.02] transition-colors group">
                        <div className="flex items-center gap-5">
                           <div className="w-12 h-12 rounded-2xl bg-[#121214] border border-white/5 flex items-center justify-center text-[#8257e5] font-black text-lg shadow-inner group-hover:border-[#8257e5]/30 transition-all">
                             {i + 1}
                           </div>
                           <div className="flex flex-col gap-0.5">
                             <span className="text-sm font-bold text-[#e1e1e6] group-hover:text-white transition-colors">
                               {products.find(p => p.id === sale.productId)?.name || 'Produto Removido'}
                             </span>
                             <span className="text-xs text-[#a8a8b3] flex items-center gap-2 italic">
                                {new Date(sale.date).toLocaleString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                                <span className="w-1 h-1 bg-[#323238] rounded-full" />
                                {sale.quantity} {sale.quantity === 1 ? 'unid.' : 'unid.'}
                             </span>
                           </div>
                        </div>
                        <div className="text-right">
                           <div className="text-base font-black text-[#04d361]">{formatCurrency(sale.totalPrice)}</div>
                           <div className="text-[10px] uppercase font-bold text-[#a8a8b3] tracking-widest mt-0.5">Dinheiro</div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-20 text-[#a8a8b3] font-medium italic">Nenhuma venda registrada até o momento.</div>
                  )}
               </div>
            </CardContent>
         </Card>

         {/* Platform Sidebar Stats */}
         <div className="space-y-6">
            <Card className="bg-[#202024] border-white/5 border-l-4 border-l-[#8257e5]">
               <CardHeader className="pb-3 px-6 pt-6">
                 <CardTitle className="text-sm font-bold text-[#8257e5] uppercase tracking-[0.2em]">Dica Rocket</CardTitle>
               </CardHeader>
               <CardContent className="px-6 pb-6">
                  <p className="text-sm text-[#e1e1e6] leading-relaxed">
                    “O sucesso da sua lanchonete depende de um estoque controlado e métricas claras. Use o Dashboard para guiar suas decisões.”
                  </p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-[#323238]" />
                    <span className="text-[10px] font-bold text-[#a8a8b3]">Equipe LanchoneteSys</span>
                  </div>
               </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#8257e5] to-[#633bbc] border-none text-white overflow-hidden relative group cursor-pointer shadow-indigo-500/10 shadow-2xl transition-all hover:scale-[1.02]">
               <CardHeader>
                 <CardTitle className="text-xl font-black">Upgrade Pro</CardTitle>
                 <CardDescription className="text-white/70">Libere relatórios avançados e IA.</CardDescription>
               </CardHeader>
               <CardContent>
                  <Button className="w-full bg-white text-[#8257e5] hover:bg-[#e1e1e6] font-black rounded-lg h-11">
                    Fazer Upgrade <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
               </CardContent>
               <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
            </Card>

            <Card className="bg-[#121214] border-white/5 p-6 space-y-4">
              <h3 className="text-sm font-bold text-[#e1e1e6]">Links úteis</h3>
              <div className="space-y-2">
                <Button variant="ghost" className="w-full justify-between text-[#a8a8b3] hover:text-white hover:bg-white/5 px-2">
                  <span>Indique e ganhe</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" className="w-full justify-between text-[#a8a8b3] hover:text-white hover:bg-white/5 px-2">
                  <span>Conhecer a comunidade</span>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            </Card>
         </div>
      </div>
    </div>
  );
}

// Chevron component import fix
import { ChevronRight } from 'lucide-react';
