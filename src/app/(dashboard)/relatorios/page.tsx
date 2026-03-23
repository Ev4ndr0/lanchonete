'use client';

import { useStore } from '@/store/useStore';
import { useState, useEffect, useMemo } from 'react';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Package, TrendingUp, Calendar, Trophy, BarChart3, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { isToday, isThisWeek, isThisMonth, parseISO } from 'date-fns';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type FilterType = 'today' | 'week' | 'month';

export default function ReportsPage() {
  const { sales, products } = useStore();
  const [filter, setFilter] = useState<FilterType>('today');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredSales = useMemo(() => {
    return sales.filter((sale) => {
      const date = parseISO(sale.date);
      if (filter === 'today') return isToday(date);
      if (filter === 'week') return isThisWeek(date, { weekStartsOn: 0 }); // Domingo
      if (filter === 'month') return isThisMonth(date);
      return true;
    });
  }, [sales, filter]);

  const reportData = useMemo(() => {
    const data: Record<string, { name: string; category: string; quantity: number; revenue: number }> = {};
    
    filteredSales.forEach((sale) => {
      if (!data[sale.productId]) {
        const productInfo = products.find(p => p.id === sale.productId);
        data[sale.productId] = {
          name: sale.productName,
          category: productInfo?.category || 'Desconhecido',
          quantity: 0,
          revenue: 0,
        };
      }
      data[sale.productId].quantity += sale.quantity;
      data[sale.productId].revenue += sale.totalPrice;
    });

    return Object.values(data).sort((a, b) => b.revenue - a.revenue);
  }, [filteredSales, products]);

  const totalRevenue = reportData.reduce((acc, item) => acc + item.revenue, 0);
  const totalItemsSold = reportData.reduce((acc, item) => acc + item.quantity, 0);

  if (!mounted) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const stats = [
    { title: 'Faturamento Total', value: formatCurrency(totalRevenue), icon: TrendingUp, color: 'text-[#04d361]', bg: 'bg-[#04d361]/10', trend: '+12.5%', isUp: true },
    { title: 'Produtos Vendidos', value: String(totalItemsSold), icon: Package, color: 'text-[#8257e5]', bg: 'bg-[#8257e5]/10', trend: '+5.2%', isUp: true },
    { title: 'Volume de Pedidos', value: String(filteredSales.length), icon: BarChart3, color: 'text-[#fba94c]', bg: 'bg-[#fba94c]/10', trend: '-2.1%', isUp: false },
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#e1e1e6]">Inteligência</h1>
          <p className="text-[#a8a8b3] text-lg">Análise profunda de performance e tendências.</p>
        </div>

        <Tabs value={filter} onValueChange={(v) => setFilter(v as FilterType)} className="w-full lg:w-auto">
          <TabsList className="bg-[#202024] border border-white/5 p-1 h-12 rounded-xl grid grid-cols-3 gap-1">
            <TabsTrigger value="today" className="rounded-lg data-[state=active]:bg-[#8257e5] data-[state=active]:text-white text-[#a8a8b3] font-bold">Hoje</TabsTrigger>
            <TabsTrigger value="week" className="rounded-lg data-[state=active]:bg-[#8257e5] data-[state=active]:text-white text-[#a8a8b3] font-bold">Semana</TabsTrigger>
            <TabsTrigger value="month" className="rounded-lg data-[state=active]:bg-[#8257e5] data-[state=active]:text-white text-[#a8a8b3] font-bold">Mês</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-[#202024] border-white/5 shadow-xl transition-all hover:border-[#8257e5]/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className={cn("p-3 rounded-xl", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <div className={cn(
                  "flex items-center gap-1 text-[10px] font-black px-2 py-1 rounded-full",
                  stat.isUp ? "bg-[#04d361]/10 text-[#04d361]" : "bg-[#f75a68]/10 text-[#f75a68]"
                )}>
                  {stat.isUp ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                  {stat.trend}
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-[0.2em]">{stat.title}</p>
                <h3 className="text-2xl font-black text-[#e1e1e6] tracking-tight">{stat.value}</h3>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Main Table */}
        <div className="lg:col-span-2 bg-[#202024] rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
          <div className="p-6 md:p-8 border-b border-white/5 flex items-center justify-between bg-white/[0.01]">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-xl bg-[#8257e5]/10 flex items-center justify-center text-[#8257e5]">
                  <TrendingUp className="w-5 h-5" />
               </div>
               <div>
                 <h2 className="text-lg font-bold text-[#e1e1e6]">Performance de Produtos</h2>
                 <p className="text-xs text-[#a8a8b3]">Ranking de faturamento e volume</p>
               </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            {reportData.length === 0 ? (
              <div className="p-20 text-center flex flex-col items-center">
                <Calendar className="w-12 h-12 text-[#a8a8b3] opacity-20 mb-4" />
                <p className="text-[#a8a8b3] font-medium italic">Nenhuma atividade registrada neste período.</p>
              </div>
            ) : (
              <Table>
                <TableHeader className="bg-white/[0.02]">
                  <TableRow className="border-white/5 hover:bg-transparent">
                    <TableHead className="text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px] py-6 pl-8">Produto</TableHead>
                    <TableHead className="text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Categoria</TableHead>
                    <TableHead className="text-right text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Vendas</TableHead>
                    <TableHead className="text-right text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px] pr-8">Receita</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reportData.map((item, index) => (
                    <TableRow key={index} className="border-white/5 group transition-colors hover:bg-white/[0.01]">
                      <TableCell className="py-6 pl-8">
                        <div className="flex items-center gap-3">
                           <span className="text-[10px] font-black text-[#323238] w-4">{index + 1}</span>
                           <span className="font-bold text-[#e1e1e6] group-hover:text-white transition-colors">{item.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                         <Badge className="bg-[#121214] text-[#a8a8b3] border-white/5 px-2.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-widest">
                            {item.category}
                         </Badge>
                      </TableCell>
                      <TableCell className="text-right font-medium text-[#e1e1e6]">
                        {item.quantity} units
                      </TableCell>
                      <TableCell className="text-right pr-8 font-black text-[#04d361]">
                        {formatCurrency(item.revenue)}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </div>
        </div>

        {/* Side Ranking */}
        <div className="space-y-6">
          <Card className="bg-[#202024] border-white/5 rounded-3xl overflow-hidden shadow-2xl">
            <CardHeader className="p-6 pb-4 border-b border-white/5 bg-white/[0.01]">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg font-bold text-[#e1e1e6] flex items-center gap-2">
                   <Trophy className="w-4 h-4 text-[#fba94c]" />
                   Hall da Fama
                </CardTitle>
                <Badge className="bg-[#fba94c]/10 text-[#fba94c] border-none text-[10px] font-black">TOP 3</Badge>
              </div>
            </CardHeader>
            <CardContent className="p-6 space-y-6">
              {reportData.slice(0, 3).map((item, index) => (
                <div key={index} className="relative group p-4 rounded-2xl bg-[#121214] border border-white/5 transition-all hover:border-[#8257e5]/30">
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-10 h-10 rounded-xl flex items-center justify-center font-black text-sm shrink-0 shadow-lg",
                      index === 0 ? 'bg-[#fba94c] text-[#121214]' : 
                      index === 1 ? 'bg-[#a8a8b3] text-[#121214]' : 
                      'bg-[#c99849] text-[#121214]'
                    )}>
                      #{index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#e1e1e6] truncate">{item.name}</p>
                      <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-tighter">{item.quantity} vendas acumuladas</p>
                    </div>
                    <div className="text-right">
                       <p className="text-xs font-black text-[#04d361]">{formatCurrency(item.revenue)}</p>
                    </div>
                  </div>
                  {index === 0 && (
                    <div className="absolute -top-2 -right-2 bg-[#8257e5] text-white p-1 rounded-full shadow-lg animate-bounce">
                      <Trophy className="w-3 h-3" />
                    </div>
                  )}
                </div>
              ))}
              {reportData.length === 0 && (
                <div className="text-center py-10 opacity-20">
                   <BarChart3 className="w-10 h-10 mx-auto mb-2 text-[#a8a8b3]" />
                   <p className="text-xs font-bold text-[#a8a8b3] uppercase tracking-widest">Sem dados</p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-[#8257e5] border-none rounded-3xl overflow-hidden shadow-2xl relative group cursor-pointer hover:scale-[1.02] transition-transform">
             <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-white/20 transition-colors" />
             <CardContent className="p-8 relative z-10 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                   <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <div className="space-y-1">
                   <h3 className="text-white font-black text-xl">Upgrade Pro</h3>
                   <p className="text-white/70 text-sm leading-relaxed">Libere previsões de demanda com IA e relatórios de lucratividade líquida.</p>
                </div>
                <Button className="w-full bg-white text-[#8257e5] font-black hover:bg-white/90 rounded-xl h-11">
                   Conhecer Planos
                </Button>
             </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
