'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { UserPlus, Loader2, Store, Mail, Lock, User, ArrowRight, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    lanchoneteName: '',
    password: '',
  });
  const [isLoading, setIsLoading] = useState(false);
  const { signup } = useStore();
  const router = useRouter();
  const { toast } = useToast();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulação de delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1500));

    if (formData.name && formData.email && formData.lanchoneteName && formData.password) {
      signup({
        name: formData.name,
        email: formData.email,
        lanchoneteName: formData.lanchoneteName,
      });
      
      toast({
        title: "Conta Ativada!",
        description: `Seja bem-vindo, ${formData.name}. Sua jornada começa agora.`,
        className: "bg-[#04d361] border-none text-white font-bold"
      });
      
      router.push('/dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Dados incompletos",
        description: "Preencha todos os campos para prosseguir.",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121214] p-4 py-16 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-[#8257e5]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="w-full max-w-lg space-y-10 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-3 bg-[#8257e5] rounded-2xl shadow-2xl shadow-[#8257e5]/20">
            <UserPlus className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-1">
             <h1 className="text-3xl font-black tracking-tighter text-white uppercase">INICIAR <span className="text-[#8257e5]">OPERAÇÃO</span></h1>
             <p className="text-[10px] font-black uppercase tracking-[0.4em] text-[#a8a8b3]">Cadastro de Novo Estabelecimento</p>
          </div>
        </div>

        <Card className="bg-[#202024] border-white/5 shadow-2xl rounded-[40px] overflow-hidden">
          <CardHeader className="pt-12 pb-8 px-12">
            <CardTitle className="text-2xl font-bold text-[#e1e1e6]">Criar Conta</CardTitle>
            <CardDescription className="text-[#a8a8b3]">Junte-se a milhares de empreendedores que utilizam o LanchoneteSys.</CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-8 px-12 pb-10">
              <div className="space-y-3">
                <Label htmlFor="lanchoneteName" className="text-xs font-black uppercase tracking-widest text-[#a8a8b3] ml-1">Nome da sua Lanchonete</Label>
                <div className="relative group">
                   <Store className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#323238] group-focus-within:text-[#8257e5] transition-colors" />
                   <Input 
                    id="lanchoneteName" 
                    placeholder="Ex: Burger Tech, Pizza Code" 
                    required 
                    value={formData.lanchoneteName}
                    onChange={handleChange}
                    className="h-14 bg-[#121214] border-white/5 pl-14 rounded-2xl focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] transition-all"
                  />
                </div>
                <p className="text-[10px] text-[#323238] font-bold uppercase tracking-tighter ml-1">Usado como identidade visual no sistema.</p>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="space-y-3">
                  <Label htmlFor="name" className="text-xs font-black uppercase tracking-widest text-[#a8a8b3] ml-1">Seu Nome</Label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#323238] group-focus-within:text-[#8257e5] transition-colors" />
                    <Input 
                      id="name" 
                      placeholder="Nome" 
                      required 
                      value={formData.name}
                      onChange={handleChange}
                      className="h-14 bg-[#121214] border-white/5 pl-14 rounded-2xl focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-[#a8a8b3] ml-1">E-mail Corporativo</Label>
                  <div className="relative group">
                    <Mail className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#323238] group-focus-within:text-[#8257e5] transition-colors" />
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="seu@email.com" 
                      required 
                      value={formData.email}
                      onChange={handleChange}
                      className="h-14 bg-[#121214] border-white/5 pl-14 rounded-2xl focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] transition-all"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Label htmlFor="password" title="Dica: Use caracteres especiais" className="text-xs font-black uppercase tracking-widest text-[#a8a8b3] ml-1">Senha de Acesso</Label>
                <div className="relative group">
                   <Lock className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-[#323238] group-focus-within:text-[#8257e5] transition-colors" />
                   <Input 
                    id="password" 
                    type="password" 
                    required 
                    placeholder="Mínimo de 6 dígitos"
                    value={formData.password}
                    onChange={handleChange}
                    className="h-14 bg-[#121214] border-white/5 pl-14 rounded-2xl focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] transition-all"
                  />
                </div>
              </div>
            </CardContent>

            <CardFooter className="flex flex-col space-y-8 px-12 pb-12">
              <Button 
                type="submit" 
                className="w-full h-16 bg-[#8257e5] hover:bg-[#996dff] text-white rounded-2xl font-black uppercase tracking-[0.2em] shadow-xl shadow-[#8257e5]/20 group active:scale-95 transition-all text-sm"
                disabled={isLoading}
              >
                {isLoading ? (
                   <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <span className="flex items-center gap-3">
                    GERAR MINHA CONTA 
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </span>
                )}
              </Button>

              <div className="text-center space-y-4">
                 <p className="text-[10px] text-[#323238] font-bold uppercase tracking-widest leading-relaxed">
                   Ao clicar em "Gerar minha conta", você aceita os <span className="text-[#8257e5]">Termos de Serviço</span> e <span className="text-[#8257e5]">Políticas de Privacidade</span>.
                 </p>
                 <div className="pt-2">
                    <p className="text-xs font-black text-[#a8a8b3]">
                      JÁ POSSUI CADASTRO? {' '}
                      <Link href="/login" className="text-[#8257e5] hover:text-[#996dff] transition-colors ml-1">
                        ENTRAR NA PLATAFORMA
                      </Link>
                    </p>
                 </div>
              </div>
            </CardFooter>
          </form>
        </Card>

        <div className="flex justify-center items-center gap-4 text-[#323238]">
           <div className="flex items-center gap-1.5 font-black text-[10px] uppercase tracking-widest">
              <ShieldCheck className="w-4 h-4 text-[#04d361]" /> Auditoria Ativa
           </div>
           <div className="w-[1px] h-3 bg-white/5" />
           <div className="font-black text-[10px] uppercase tracking-widest">v1.2.4-stable</div>
        </div>
      </div>
    </div>
  );
}
