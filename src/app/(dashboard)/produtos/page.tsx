'use client';

import { useStore } from '@/store/useStore';
import { Product } from '@/lib/types';
import { useState, useEffect } from 'react';
import { Plus, Edit2, AlertCircle, Package, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { ProductForm } from './components/product-form';
import { useToast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Input } from '@/components/ui/input';

export default function ProductsPage() {
  const { products, addProduct, updateProduct } = useStore();
  const { toast } = useToast();
  
  const [mounted, setMounted] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productToEdit, setProductToEdit] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'n' &&
        !isModalOpen &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        setProductToEdit(null);
        setIsModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isModalOpen]);

  const handleSaveProduct = (data: Omit<Product, 'id'>) => {
    if (productToEdit) {
      updateProduct(productToEdit.id, data);
      toast({ title: 'Sucesso', description: 'Produto atualizado com sucesso.' });
    } else {
      addProduct(data);
      toast({ title: 'Sucesso', description: 'Produto cadastrado com sucesso.' });
    }
  };

  const openEditModal = (product: Product) => {
    setProductToEdit(product);
    setIsModalOpen(true);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (!mounted) return null;

  return (
    <div className="space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-[#e1e1e6]">Cardápio</h1>
          <p className="text-[#a8a8b3] text-lg">Cadastro e edição de produtos e preços.</p>
        </div>
        <Button 
          onClick={() => {
            setProductToEdit(null);
            setIsModalOpen(true);
          }}
          className="bg-[#8257e5] hover:bg-[#996dff] text-white rounded-xl shadow-lg shadow-[#8257e5]/20 font-bold px-8 h-12 transition-all hover:scale-105 active:scale-95"
        >
          <Plus className="w-5 h-5 mr-3" />
          Novo Produto 
          <span className="hidden md:inline-flex ml-3 text-[10px] font-black bg-white/20 px-1.5 py-0.5 rounded border border-white/10 uppercase tracking-tighter">N</span>
        </Button>
      </div>

      <div className="bg-[#202024] rounded-3xl border border-white/5 overflow-hidden shadow-2xl">
        {/* Search Header */}
        <div className="p-6 md:p-8 border-b border-white/5 flex flex-col md:flex-row items-center gap-6 bg-white/[0.01]">
           <div className="relative flex-1 group">
             <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8a8b3] group-focus-within:text-[#8257e5] transition-colors" />
             <Input 
                placeholder="Filtrar por nome ou categoria..." 
                className="bg-[#121214] border-white/10 pl-11 h-11 focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-sm text-[#e1e1e6] rounded-xl"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
             />
           </div>
           <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-[0.2em]">
             Total: {filteredProducts.length} itens
           </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="p-20 text-center flex flex-col items-center">
            <div className="w-20 h-20 bg-white/[0.02] border border-white/5 rounded-3xl flex items-center justify-center mb-6 shadow-inner">
              <Package className="w-10 h-10 text-[#a8a8b3] opacity-30" />
            </div>
            <h3 className="text-xl font-bold text-[#e1e1e6]">Cardápio vazio</h3>
            <p className="text-[#a8a8b3] mt-2 mb-8 max-w-xs leading-relaxed">Não encontramos nenhum produto com este filtro. Adicione um novo para começar.</p>
            <Button 
              onClick={() => setIsModalOpen(true)}
              className="bg-[#8257e5] hover:bg-[#996dff] px-6 h-11 rounded-xl"
            >
              Adicionar Primeiro Produto
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <Table>
              <TableHeader className="bg-white/[0.02]">
                <TableRow className="border-white/5 hover:bg-transparent">
                  <TableHead className="text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px] py-6 pl-8">Nome</TableHead>
                  <TableHead className="text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Categoria</TableHead>
                  <TableHead className="text-right text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Preço</TableHead>
                  <TableHead className="text-right text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px]">Qtd. Estoque</TableHead>
                  <TableHead className="w-[120px] text-center text-[#a8a8b3] font-bold uppercase tracking-widest text-[10px] pr-8">Ações</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredProducts.map((product) => (
                  <TableRow key={product.id} className="group border-white/5 transition-colors hover:bg-white/[0.02]">
                    <TableCell className="py-6 pl-8">
                      <div className="flex items-center gap-3">
                         <div className="w-1.5 h-1.5 rounded-full bg-[#323238] group-hover:bg-[#8257e5] transition-colors" />
                         <span className="font-bold text-[#e1e1e6] group-hover:text-white transition-colors">{product.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge className="bg-[#121214] text-[#a8a8b3] border-white/5 px-2.5 py-1 rounded shadow-none text-[10px] font-bold uppercase tracking-widest">
                        {product.category}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right font-black text-[#04d361]">
                      {new Intl.NumberFormat('pt-BR', {
                        style: 'currency',
                        currency: 'BRL',
                      }).format(product.price)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2.5">
                        {product.quantity < 5 && (
                          <div className="relative group/alert">
                            <AlertCircle className="w-4 h-4 text-[#f75a68]" />
                            <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-[#121214] border border-white/10 px-2 py-1 rounded text-[10px] text-[#f75a68] opacity-0 group-hover/alert:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              Estoque Baixo
                            </div>
                          </div>
                        )}
                        <span className={cn(
                          "font-bold",
                          product.quantity === 0 ? 'text-[#f75a68]' : 'text-[#e1e1e6]'
                        )}>
                          {product.quantity}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center pr-8">
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => openEditModal(product)}
                        className="opacity-0 group-hover:opacity-100 transition-all hover:bg-[#8257e5]/10 hover:text-[#8257e5] rounded-lg"
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </div>

      <ProductForm 
        open={isModalOpen} 
        onOpenChange={setIsModalOpen}
        productToEdit={productToEdit}
        onSave={handleSaveProduct}
      />
    </div>
  );
}
