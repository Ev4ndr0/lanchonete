'use client';

import { useStore } from '@/store/useStore';
import { useState, useMemo, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Package, AlertCircle, DollarSign, Filter, ArchiveX, ChevronDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

type StockFilterStatus = 'all' | 'normal' | 'low' | 'empty';
type CategoryFilter = 'all' | 'Lanches' | 'Bebidas' | 'Doces';

export default function EstoquePage() {
  const { products } = useStore();
  const [mounted, setMounted] = useState(false);
  const [statusFilter, setStatusFilter] = useState<StockFilterStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');

  useEffect(() => {
    setMounted(true);
  }, []);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      if (statusFilter === 'empty' && p.quantity > 0) return false;
      if (statusFilter === 'low' && (p.quantity === 0 || p.quantity >= 5)) return false;
      if (statusFilter === 'normal' && p.quantity < 5) return false;
      return true;
    }).sort((a, b) => a.quantity - b.quantity);
  }, [products, statusFilter, categoryFilter]);

  const totalItemsGlobal = products.reduce((acc, p) => acc + p.quantity, 0);
  const totalValueGlobal = products.reduce((acc, p) => acc + (p.quantity * p.price), 0);
  const lowStockCountGlobal = products.filter(p => p.quantity < 5 && p.quantity > 0).length;
  const emptyStockCountGlobal = products.filter(p => p.quantity === 0).length;

  if (!mounted) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const stats = [
    { title: 'Volume Total', value: `${totalItemsGlobal} itens`, icon: Package, color: 'text-[#8257e5]', bg: 'bg-[#8257e5]/10' },
    { title: 'Investimento', value: formatCurrency(totalValueGlobal), icon: DollarSign, color: 'text-[#04d361]', bg: 'bg-[#04d361]/10' },
    { title: 'Alertas', value: `${lowStockCountGlobal} críticos`, icon: AlertCircle, color: 'text-[#f75a68]', bg: 'bg-[#f75a68]/10' },
    { title: 'Esgotados', value: `${emptyStockCountGlobal} zerados`, icon: ArchiveX, color: 'text-[#323238]', bg: 'bg-[#323238]/20' }
  ];

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#e1e1e6]">Estoque</h1>
          <p className="text-[#a8a8b3] text-lg">Controle e auditoria de insumos em tempo real.</p>
        </div>
        <div className="flex gap-3">
           <Button variant="outline" className="border-white/10 bg-[#202024] text-[#e1e1e6] hover:bg-white/5 h-11 px-6 rounded-xl">
             Exportar Relatório
           </Button>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card key={i} className="bg-[#202024] border-white/5 shadow-xl transition-all hover:border-[#8257e5]/20 group">
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className={cn("p-3 rounded-xl", stat.bg)}>
                  <stat.icon className={cn("h-5 w-5", stat.color)} />
                </div>
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-[0.2em]">{stat.title}</p>
                  <h3 className="text-lg font-bold text-[#e1e1e6]">{stat.value}</h3>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="bg-[#202024] rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
        {/* Filters Header */}
        <div className="p-6 md:p-8 border-b border-white/5 flex flex-col lg:flex-row gap-6 items-center justify-between bg-white/[0.01]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#8257e5]/10 flex items-center justify-center text-[#8257e5]">
               <Filter className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-[#e1e1e6]">Listagem Técnica</h2>
              <p className="text-xs text-[#a8a8b3]">Filtre por categoria ou disponibilidade</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            <Select value={categoryFilter} onValueChange={(val: CategoryFilter) => setCategoryFilter(val)}>
              <SelectTrigger className="w-full sm:w-[200px] h-11 bg-[#121214] border-white/10 text-[#e1e1e6] focus:ring-[#8257e5] rounded-xl">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent className="bg-[#121214] border-white/10 text-[#e1e1e6]">
                <SelectItem value="all">Todas as Categorias</SelectItem>
                <SelectItem value="Lanches">Lanches</SelectItem>
                <SelectItem value="Bebidas">Bebidas</SelectItem>
                <SelectItem value="Doces">Doces</SelectItem>
              </SelectContent>
            </Select>

            <Select value={statusFilter} onValueChange={(val: StockFilterStatus) => setStatusFilter(val)}>
              <SelectTrigger className="w-full sm:w-[200px] h-11 bg-[#121214] border-white/10 text-[#e1e1e6] focus:ring-[#8257e5] rounded-xl">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent className="bg-[#121214] border-white/10 text-[#e1e1e6]">
                <SelectItem value="all">Ver Tudo</SelectItem>
                <SelectItem value="normal">Estoque Normal</SelectItem>
                <SelectItem value="low">Em Alerta</SelectItem>
                <SelectItem value="empty">Esgotados</SelectItem>
              </SelectContent>
            </Select>

            {(statusFilter !== 'all' || categoryFilter !== 'all') && (
              <Button 
                variant="ghost" 
                onClick={() => { setStatusFilter('all'); setCategoryFilter('all'); }}
                className="text-[#8257e5] hover:text-[#996dff] hover:bg-[#8257e5]/5 font-bold"
              >
                Limpar filtros
              </Button>
            )}
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto">
          {filteredProducts.length === 0 ? (
            <div className="py-20 flex flex-col items-center justify-center text-[#a8a8b3] space-y-4">
               <ArchiveX className="w-12 h-12 opacity-20" />
               <p className="text-sm font-medium italic">Nenhum resultado para estes filtros.</p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-white/[0.02]">
                <TableRow className="hover:bg-transparent border-white/5">
                  <TableHead className="text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px] py-6 pl-8">Produto</TableHead>
                  <TableHead className="text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Categoria</TableHead>
                  <TableHead className="text-right text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Qtd. Atual</TableHead>
                  <TableHead className="text-right text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Investimento</TableHead>
                  <TableHead className="text-center text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px] pr-8">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((item) => {
                  const totalVal = item.quantity * item.price;
                  const isZero = item.quantity === 0;
                  const isLow = item.quantity > 0 && item.quantity < 5;

                  return (
                    <TableRow key={item.id} className="border-white/5 hover:bg-white/[0.02] transition-colors group">
                      <TableCell className="py-6 pl-8">
                         <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#323238]" />
                            <span className="font-bold text-[#e1e1e6] group-hover:text-[#8257e5] transition-colors">{item.name}</span>
                         </div>
                      </TableCell>
                      <TableCell>
                        <span className="px-2 py-1 bg-[#121214] text-[10px] font-bold text-[#a8a8b3] rounded border border-white/5 uppercase tracking-wider">
                          {item.category}
                        </span>
                      </TableCell>
                      <TableCell className={cn(
                        "text-right font-black",
                        isZero ? 'text-[#f75a68]' : isLow ? 'text-[#fba94c]' : 'text-[#e1e1e6]'
                      )}>
                        {item.quantity} units
                      </TableCell>
                      <TableCell className="text-right font-medium text-[#04d361]">
                        {formatCurrency(totalVal)}
                      </TableCell>
                      <TableCell className="text-center pr-8">
                        {isZero ? (
                          <Badge className="bg-[#f75a68]/10 text-[#f75a68] border-[#f75a68]/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-none">Crítico</Badge>
                        ) : isLow ? (
                          <Badge className="bg-[#fba94c]/10 text-[#fba94c] border-[#fba94c]/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-none">Alerta</Badge>
                        ) : (
                          <Badge className="bg-[#04d361]/10 text-[#04d361] border-[#04d361]/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-none">Seguro</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </div>
      </div>
    </div>
  );
}
