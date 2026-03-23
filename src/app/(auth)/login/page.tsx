'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Store, ArrowRight, Loader2, Mail, Lock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useStore();
  const router = useRouter();
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulação de delay de rede
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Mock login
    if (email && password) {
      login(email);
      toast({
        title: "Bem-vindo de volta!",
        description: "Acesso autorizado com sucesso.",
        className: "bg-[#04d361] border-none text-white font-bold"
      });
      router.push('/dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Erro de credenciais",
        description: "Verifique seu e-mail e senha e tente novamente.",
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#121214] p-4 relative overflow-hidden">
      {/* Glow Effects */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#8257e5]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-5%] w-[30%] h-[30%] bg-indigo-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="w-full max-w-md space-y-8 relative z-10">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="p-3 bg-[#8257e5] rounded-2xl shadow-2xl shadow-[#8257e5]/20 hover:scale-110 transition-transform cursor-pointer">
            <Store className="w-10 h-10 text-white" />
          </div>
          <div className="space-y-1">
             <h1 className="text-3xl font-black tracking-tighter text-white">LANCHONETE<span className="text-[#8257e5]">SYS</span></h1>
             <p className="text-xs font-black uppercase tracking-[0.3em] text-[#a8a8b3]">Portal de Acesso</p>
          </div>
        </div>

        <Card className="bg-[#202024] border-white/5 shadow-2xl rounded-[32px] overflow-hidden">
          <CardHeader className="pt-10 pb-6 px-10">
            <CardTitle className="text-xl font-bold text-[#e1e1e6]">Boas-vindas</CardTitle>
            <CardDescription className="text-[#a8a8b3]">Digite seus dados para entrar na plataforma.</CardDescription>
          </CardHeader>
          
          <form onSubmit={handleSubmit}>
            <CardContent className="space-y-6 px-10 pb-8">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-xs font-black uppercase tracking-widest text-[#a8a8b3] ml-1">E-mail</Label>
                <div className="relative group">
                   <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#323238] group-focus-within:text-[#8257e5] transition-colors" />
                   <Input 
                    id="email" 
                    type="email" 
                    placeholder="voce@exemplo.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-14 bg-[#121214] border-white/5 pl-12 rounded-2xl focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between ml-1">
                  <Label htmlFor="password" title="Não esqueça sua senha" className="text-xs font-black uppercase tracking-widest text-[#a8a8b3]">Senha</Label>
                  <Link href="#" className="text-[10px] font-black uppercase tracking-widest text-[#8257e5] hover:text-[#996dff] transition-colors">Esqueceu a senha?</Link>
                </div>
                <div className="relative group">
                   <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#323238] group-focus-within:text-[#8257e5] transition-colors" />
                   <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-14 bg-[#121214] border-white/5 pl-12 rounded-2xl focus-visible:ring-[#8257e5] focus-visible:border-[#8257e5] text-[#e1e1e6] transition-all"
                  />
                </div>
              </div>
            </CardContent>
            
            <CardFooter className="flex flex-col space-y-6 px-10 pb-10">
              <Button 
                type="submit" 
                className="w-full h-14 bg-[#8257e5] hover:bg-[#996dff] text-white rounded-2xl font-black uppercase tracking-widest shadow-xl shadow-[#8257e5]/20 group active:scale-95 transition-all"
                disabled={isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-6 h-6 animate-spin" />
                ) : (
                  <span className="flex items-center gap-2">
                    ACESSAR CONTA 
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                )}
              </Button>
              
              <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-[#323238]">
                 <div className="h-[1px] flex-1 bg-white/5" />
                 AINDA NÃO TEM CONTA?
                 <div className="h-[1px] flex-1 bg-white/5" />
              </div>

              <Button asChild variant="outline" className="w-full h-14 border-white/5 bg-transparent hover:bg-white/5 text-[#e1e1e6] rounded-2xl font-black uppercase tracking-widest">
                <Link href="/signup">CRIAR UMA CONTA AGORA</Link>
              </Button>
            </CardFooter>
          </form>
        </Card>

        <div className="flex justify-center items-center gap-2 text-[#323238]">
           <ShieldCheck className="w-4 h-4" />
           <span className="text-[10px] font-black uppercase tracking-[0.2em]">Conexão Segura SSL</span>
        </div>
      </div>
    </div>
  );
}
