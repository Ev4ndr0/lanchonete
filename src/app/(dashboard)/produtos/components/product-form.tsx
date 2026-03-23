'use client';

import { Product } from '@/lib/types';
import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { Package, Hash, DollarSign, Tag, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productToEdit?: Product | null;
  onSave: (product: Omit<Product, 'id'>) => void;
}

export function ProductForm({
  open,
  onOpenChange,
  productToEdit,
  onSave,
}: ProductFormProps) {
  const { toast } = useToast();
  
  const [name, setName] = useState('');
  const [category, setCategory] = useState<Product['category']>('Lanches');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (productToEdit && open) {
      setName(productToEdit.name);
      setCategory(productToEdit.category);
      setQuantity(productToEdit.quantity.toString());
      setPrice(productToEdit.price.toString());
    } else if (open) {
      setName('');
      setCategory('Lanches');
      setQuantity('');
      setPrice('');
    }
  }, [productToEdit, open]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      toast({ title: 'Erro de Validação', description: 'Por favor, informe o nome do produto.', variant: 'destructive' });
      return;
    }
    
    const parsedQuantity = parseInt(quantity, 10);
    const parsedPrice = parseFloat(price);

    if (isNaN(parsedQuantity) || parsedQuantity < 0) {
      toast({ title: 'Erro de Validação', description: 'Quantidade inválida.', variant: 'destructive' });
      return;
    }

    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      toast({ title: 'Erro de Validação', description: 'O preço deve ser maior que zero.', variant: 'destructive' });
      return;
    }

    onSave({
      name: name.trim(),
      category,
      quantity: parsedQuantity,
      price: parsedPrice,
    });
    
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[480px] bg-[#121214] border-white/10 p-0 overflow-hidden rounded-3xl animate-in zoom-in-95 duration-200">
        <DialogHeader className="p-8 pb-0 flex flex-row items-center justify-between">
          <div className="space-y-1">
            <DialogTitle className="text-2xl font-black text-[#e1e1e6] flex items-center gap-3">
              <div className="p-2 bg-[#8257e5]/10 rounded-xl">
                 <Package className="w-5 h-5 text-[#8257e5]" />
              </div>
              {productToEdit ? 'Editar Item' : 'Novo Item'}
            </DialogTitle>
            <p className="text-xs text-[#a8a8b3] font-medium uppercase tracking-[0.1em]">Configurações do Cardápio</p>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="px-8 py-8 space-y-6">
          <div className="space-y-2 group">
            <Label htmlFor="name" className="text-xs font-bold text-[#a8a8b3] uppercase tracking-widest pl-1">Nome do Produto</Label>
            <div className="relative">
              <Tag className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8a8b3] group-focus-within:text-[#8257e5] transition-colors" />
              <Input
                id="name"
                placeholder="Ex: Hambúrguer Artesanal"
                value={name}
                onChange={(e) => setName(e.target.value)}
                autoComplete="off"
                className="bg-[#202024] border-white/5 h-12 pl-12 focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] rounded-xl"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="category" className="text-xs font-bold text-[#a8a8b3] uppercase tracking-widest pl-1">Categoria</Label>
            <Select
              value={category}
              onValueChange={(val) => setCategory(val as Product['category'])}
            >
              <SelectTrigger id="category" className="bg-[#202024] border-white/5 h-12 focus:ring-[#8257e5] text-[#e1e1e6] rounded-xl">
                <SelectValue placeholder="Selecione a categoria" />
              </SelectTrigger>
              <SelectContent className="bg-[#121214] border-white/10 text-[#e1e1e6]">
                <SelectItem value="Lanches" className="focus:bg-[#8257e5]/10 focus:text-[#8257e5]">Lanches</SelectItem>
                <SelectItem value="Bebidas" className="focus:bg-[#8257e5]/10 focus:text-[#8257e5]">Bebidas</SelectItem>
                <SelectItem value="Doces" className="focus:bg-[#8257e5]/10 focus:text-[#8257e5]">Doces</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-2 group">
              <Label htmlFor="price" className="text-xs font-bold text-[#a8a8b3] uppercase tracking-widest pl-1">Preço (R$)</Label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8a8b3] group-focus-within:text-[#04d361] transition-colors" />
                <Input
                  id="price"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="0,00"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="bg-[#202024] border-white/5 h-12 pl-12 focus-visible:ring-[#04d361] focus-visible:border-[#04d361] text-[#e1e1e6] rounded-xl"
                />
              </div>
            </div>
            <div className="space-y-2 group">
              <Label htmlFor="quantity" className="text-xs font-bold text-[#a8a8b3] uppercase tracking-widest pl-1">Estoque</Label>
              <div className="relative">
                <Hash className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#a8a8b3] group-focus-within:text-[#8257e5] transition-colors" />
                <Input
                  id="quantity"
                  type="number"
                  min="0"
                  placeholder="0"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="bg-[#202024] border-white/5 h-12 pl-12 focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] rounded-xl"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="mt-8 gap-3 sm:gap-0">
            <Button 
              type="button" 
              variant="ghost" 
              onClick={() => onOpenChange(false)}
              className="text-[#a8a8b3] hover:text-[#e1e1e6] hover:bg-white/5 h-12 font-bold px-6 rounded-xl"
            >
              Cancelar
            </Button>
            <Button 
              type="submit"
              className="bg-[#8257e5] hover:bg-[#996dff] text-white font-black h-12 px-10 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-[#8257e5]/20"
            >
              Salvar Produto
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
