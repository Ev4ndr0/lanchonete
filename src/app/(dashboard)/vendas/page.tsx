'use client';

import { useStore } from '@/store/useStore';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { ShoppingCart, Plus, Minus, Search, Tag } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function SalesPage() {
  const { products, addSale } = useStore();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Local state to hold the quantity selected for each product
  const [quantities, setQuantities] = useState<Record<string, number>>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleQuantityChange = (productId: string, value: number, max: number) => {
    let finalValue = value;
    if (finalValue < 0) finalValue = 0;
    if (finalValue > max) finalValue = max;
    setQuantities((prev) => ({ ...prev, [productId]: finalValue }));
  };

  const handleSell = (productId: string, name: string, price: number) => {
    const qty = quantities[productId] || 0;
    if (qty <= 0) return;

    addSale({
      productId,
      productName: name,
      quantity: qty,
      unitPrice: price,
      totalPrice: price * qty,
    });

    toast({
      title: 'Venda Confirmada!',
      description: `${qty}x ${name} adicionado ao histórico.`,
      className: "bg-[#04d361] border-none text-white font-bold"
    });

    // Reset quantity
    setQuantities((prev) => ({ ...prev, [productId]: 0 }));
  };

  if (!mounted) return null;

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
  };

  const getProductsByCategory = () => {
    const grouped: Record<string, typeof products> = {
      Lanches: [],
      Bebidas: [],
      Doces: [],
    };
    products.forEach((p) => {
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (matchesSearch && grouped[p.category]) {
        grouped[p.category].push(p);
      }
    });
    return grouped;
  };

  const groupedProducts = getProductsByCategory();

  return (
    <div className="space-y-10">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-2">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#e1e1e6]">Ponto de Venda</h1>
          <p className="text-[#a8a8b3] text-lg">Selecione e registre pedidos instantaneamente.</p>
        </div>
        
        <div className="relative w-full lg:max-w-md group">
           <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8a8b3] group-focus-within:text-[#8257e5] transition-colors" />
           <Input 
              placeholder="Pesquisar no cardápio..." 
              className="bg-[#202024] border-white/5 pl-11 h-12 focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-sm text-[#e1e1e6] rounded-xl shadow-2xl"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
           />
        </div>
      </div>

      <div className="space-y-12 pb-12">
        {Object.entries(groupedProducts).map(([category, items]) => {
          if (items.length === 0) return null;
          return (
            <div key={category} className="space-y-6">
              <div className="flex items-center gap-4">
                <h2 className="text-xs font-black text-[#8257e5] uppercase tracking-[0.3em] flex items-center gap-3">
                  <span className="w-8 h-[1px] bg-[#8257e5]/30" />
                  {category}
                </h2>
                <Badge className="bg-[#8257e5]/10 text-[#8257e5] border-none text-[10px] font-bold px-2 py-0">
                  {items.length} ITENS
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                {items.map((product) => {
                  const qty = quantities[product.id] || 0;
                  const isOutOfStock = product.quantity === 0;

                  return (
                    <Card key={product.id} className={cn(
                      "flex flex-col bg-[#202024] border-white/5 overflow-hidden transition-all duration-300 group hover:border-[#8257e5]/40",
                      isOutOfStock && "opacity-40 grayscale pointer-events-none"
                    )}>
                      <CardHeader className="p-6 pb-4">
                        <div className="flex justify-between items-start gap-3">
                          <CardTitle className="text-lg font-bold text-[#e1e1e6] leading-tight group-hover:text-white transition-colors">
                            {product.name}
                          </CardTitle>
                          <div className="p-1 px-2.5 rounded-lg bg-[#04d361]/10 text-[#04d361] border border-[#04d361]/20 font-black text-xs shrink-0 shadow-lg shadow-[#04d361]/5 uppercase tracking-tighter">
                            {formatCurrency(product.price)}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 mt-3">
                          {isOutOfStock ? (
                            <span className="text-[10px] font-black text-[#f75a68] uppercase tracking-widest bg-[#f75a68]/10 px-2 py-0.5 rounded">Esgotado</span>
                          ) : (
                            <span className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-widest flex items-center gap-1.5">
                              <div className={cn("w-1.5 h-1.5 rounded-full", product.quantity < 5 ? 'bg-[#fba94c] animate-pulse' : 'bg-[#323238]')} />
                              {product.quantity} Disponíveis
                            </span>
                          )}
                        </div>
                      </CardHeader>
                      
                      <CardContent className="flex-1 px-6 pb-6">
                        <div className="p-3 bg-[#121214] rounded-2xl flex items-center justify-between border border-white/5 mt-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 shrink-0 text-[#a8a8b3] hover:text-[#e1e1e6] hover:bg-white/5 transition-all disabled:opacity-20"
                            disabled={qty <= 0}
                            onClick={() => handleQuantityChange(product.id, qty - 1, product.quantity)}
                          >
                            <Minus className="h-5 w-5" />
                          </Button>
                          
                          <div className="flex flex-col items-center">
                            <span className={cn(
                              "text-xl font-black transition-all",
                              qty > 0 ? "text-[#8257e5] scale-110" : "text-[#323238]"
                            )}>
                              {qty < 10 ? `0${qty}` : qty}
                            </span>
                          </div>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-10 w-10 shrink-0 text-[#a8a8b3] hover:text-[#8257e5] hover:bg-[#8257e5]/10 transition-all disabled:opacity-20"
                            disabled={qty >= product.quantity}
                            onClick={() => handleQuantityChange(product.id, qty + 1, product.quantity)}
                          >
                            <Plus className="h-5 w-5" />
                          </Button>
                        </div>
                      </CardContent>

                      <CardFooter className="p-4 pt-0">
                        <Button
                          className={cn(
                            "w-full font-black text-sm h-14 rounded-2xl transition-all shadow-xl active:scale-95",
                            qty > 0 
                              ? "bg-[#8257e5] hover:bg-[#996dff] text-white shadow-[#8257e5]/20" 
                              : "bg-[#121214] text-[#323238] border border-white/5 pointer-events-none"
                          )}
                          onClick={() => handleSell(product.id, product.name, product.price)}
                        >
                          {qty > 0 ? (
                            <div className="flex items-center justify-between w-full px-2">
                               <ShoppingCart className="w-5 h-5 opacity-40" />
                               <span>Confirmar Pedido</span>
                               <span className="bg-white/10 px-2 py-1 rounded text-[10px]">{formatCurrency(qty * product.price)}</span>
                            </div>
                          ) : (
                            <Tag className="w-5 h-5 opacity-4)0" />
                          )}
                        </Button>
                      </CardFooter>
                    </Card>
                  );
                })}
              </div>
            </div>
          );
        })}

        {products.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-6">
            <div className="w-24 h-24 rounded-3xl bg-[#202024] border border-white/5 flex items-center justify-center shadow-inner">
               <ShoppingCart className="w-10 h-10 text-[#a8a8b3] opacity-20" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-[#e1e1e6]">Nenhum produto para vender</h3>
              <p className="text-[#a8a8b3] max-w-sm mx-auto">Cadastre novos itens no cardápio para começar a realizar operações no PDV.</p>
            </div>
            <Button asChild className="bg-[#8257e5] hover:bg-[#996dff] h-12 px-8 rounded-xl font-bold">
               <Link href="/produtos">Ir para Cardápio</Link>
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
