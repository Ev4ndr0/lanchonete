import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, Store, LineChart, Zap, ChevronRight, Play, Star, Users, ArrowRight, ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-[#121214] text-[#e1e1e6] selection:bg-[#8257e5] selection:text-white">
      {/* HEADER / NAV */}
      <header className="px-6 md:px-12 py-6 flex items-center justify-between sticky top-0 z-50 bg-[#121214]/80 backdrop-blur-xl border-b border-white/5">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-[#8257e5] p-2 rounded-xl shadow-lg shadow-[#8257e5]/20 group-hover:scale-110 transition-transform">
            <Store className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-black tracking-tighter text-white">Lanchonete<span className="text-[#8257e5]">Sys</span></span>
        </div>
        
        <nav className="hidden lg:flex items-center gap-10">
          <a href="#features" className="text-xs font-bold uppercase tracking-widest text-[#a8a8b3] hover:text-[#8257e5] transition-colors">Tecnologia</a>
          <a href="#pricing" className="text-xs font-bold uppercase tracking-widest text-[#a8a8b3] hover:text-[#8257e5] transition-colors">Assinaturas</a>
          <a href="#faq" className="text-xs font-bold uppercase tracking-widest text-[#a8a8b3] hover:text-[#8257e5] transition-colors">Ecossistema</a>
        </nav>

        <div className="flex items-center gap-6">
          <Link href="/login" className="text-xs font-bold uppercase tracking-widest text-[#a8a8b3] hover:text-[#e1e1e6] transition-colors hidden sm:block">
            Entrar
          </Link>
          <Button asChild className="bg-[#8257e5] hover:bg-[#996dff] text-white rounded-xl px-8 h-12 font-black shadow-lg shadow-[#8257e5]/20 transition-all hover:scale-105 active:scale-95">
            <Link href="/signup">RESERVAR VAGA</Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative pt-24 pb-32 md:pt-40 md:pb-52 overflow-hidden">
          {/* Background Elements */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
             <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-[#8257e5]/20 rounded-full blur-[120px] opacity-50" />
             <div className="absolute bottom-[20%] right-[-5%] w-[40%] h-[40%] bg-indigo-500/10 rounded-full blur-[100px] opacity-30" />
          </div>

          <div className="max-w-6xl mx-auto px-6 text-center space-y-10 relative z-10">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-widest text-[#8257e5] mb-4 animate-bounce">
              <span className="flex h-2 w-2 rounded-full bg-[#8257e5]"></span>
              PLATAFORMA SAAS LIBERADA
            </div>
            
            <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white leading-[0.9] md:leading-[1]">
              DOMINE A GESTÃO DA <br className="hidden md:block" />
              SUA <span className="text-[#8257e5] inline-block relative">
                LANCHONETE
                <div className="absolute -bottom-2 left-0 w-full h-2 bg-[#8257e5]/30 blur-sm" />
              </span>
            </h1>
            
            <p className="text-lg md:text-2xl text-[#a8a8b3] max-w-3xl mx-auto leading-relaxed font-medium">
              O sistema definitivo para escalar seu faturamento. PDV ultra-veloz, 
              controle de estoque cirúrgico e analytics de elite.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-8">
              <Button asChild size="lg" className="w-full sm:w-auto text-lg h-16 px-12 rounded-2xl bg-[#8257e5] hover:bg-[#996dff] font-black shadow-2xl shadow-[#8257e5]/40 transition-all hover:scale-105 active:scale-95 group">
                <Link href="/signup" className="flex items-center">
                   COMEÇAR JORNADA <ArrowRight className="ml-3 w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="w-full sm:w-auto text-lg h-16 px-10 rounded-2xl border border-white/10 hover:bg-white/5 font-bold text-white transition-all">
                <a href="#features" className="flex items-center gap-3">
                   <Play className="w-5 h-5 text-[#8257e5] fill-[#8257e5]" /> Ver Demonstração
                </a>
              </Button>
            </div>

            <div className="pt-16 flex flex-wrap justify-center items-center gap-10 opacity-40 grayscale group-hover:grayscale-0 transition-all">
               <div className="flex items-center gap-2 font-black text-xl italic tracking-tighter">ROCKET<span className="text-[#8257e5]">FOOD</span></div>
               <div className="flex items-center gap-2 font-black text-xl italic tracking-tighter text-[#04d361]">SPEED<span className="text-white">SNACK</span></div>
               <div className="flex items-center gap-2 font-black text-xl italic tracking-tighter">MEGA<span className="text-[#8257e5]">BURGER</span></div>
               <div className="flex items-center gap-2 font-black text-xl italic tracking-tighter text-indigo-400">BURGER<span className="text-white">TECH</span></div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID */}
        <section id="features" className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-xs font-black text-[#8257e5] uppercase tracking-[0.4em]">Por que nós?</h2>
                  <h3 className="text-4xl md:text-6xl font-black text-white tracking-tighter leading-tight">
                    Tecnologia de ponta para quem não aceita o básico.
                  </h3>
                </div>
                <p className="text-lg text-[#a8a8b3] leading-relaxed">
                  Esqueça planilhas lentas e sistemas travados. Desenvolvemos uma arquitetura 
                  focada em performance extrema para que você foque no que importa: <span className="text-white font-bold">seu cliente</span>.
                </p>
                
                <div className="grid gap-6">
                   {[
                     { title: "PDV de Alta Performance", desc: "Venda em milissegundos com atalhos de teclado inteligentes.", icon: Zap, color: "text-[#fba94c]" },
                     { title: "Dashboard Inteligente", desc: "Insights em tempo real para tomada de decisão baseada em dados.", icon: LineChart, color: "text-[#04d361]" },
                     { title: "Segurança de Grado Bancário", desc: "Seus dados protegidos com criptografia de ponta a ponta.", icon: ShieldCheck, color: "text-[#8257e5]" }
                   ].map((item, i) => (
                     <div key={i} className="flex gap-6 p-6 rounded-3xl bg-[#202024]/50 border border-white/5 hover:border-[#8257e5]/20 transition-all group">
                        <div className={cn("p-4 rounded-2xl bg-[#121214] border border-white/10 group-hover:scale-110 transition-transform", item.color)}>
                           <item.icon className="w-6 h-6" />
                        </div>
                        <div>
                           <h4 className="text-lg font-bold text-white mb-1">{item.title}</h4>
                           <p className="text-sm text-[#a8a8b3] leading-relaxed">{item.desc}</p>
                        </div>
                     </div>
                   ))}
                </div>
              </div>

              <div className="relative group">
                 <div className="absolute -inset-4 bg-[#8257e5]/20 rounded-[40px] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
                 <div className="relative bg-[#202024] rounded-[40px] border border-white/10 overflow-hidden shadow-2xl p-2 bg-gradient-to-br from-white/10 to-transparent">
                    <div className="bg-[#121214] rounded-[32px] overflow-hidden aspect-video relative flex items-center justify-center border border-white/5">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#8257e5]/20 to-transparent" />
                        <div className="space-y-6 text-center relative z-10 px-10">
                           <div className="w-20 h-20 rounded-full bg-[#8257e5] mx-auto flex items-center justify-center shadow-xl shadow-[#8257e5]/40 cursor-pointer hover:scale-110 transition-transform">
                              <Play className="w-8 h-8 text-white fill-white ml-1" />
                           </div>
                           <h4 className="text-xl font-bold text-white uppercase tracking-widest">Preview da Plataforma</h4>
                        </div>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION */}
        <section id="pricing" className="py-32 bg-[#09090a] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="text-center mb-24 space-y-6">
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white">PLANOS DE ACESSO</h2>
              <p className="text-xl text-[#a8a8b3] max-w-2xl mx-auto">Invista no futuro da sua lanchonete com valores que cabem no seu bolso.</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto items-center">
              
              {/* PLANO FREE */}
              <div className="bg-[#121214] p-10 rounded-[40px] border border-white/5 flex flex-col h-full hover:border-white/10 transition-all">
                <div className="space-y-2 mb-10">
                  <h3 className="text-xs font-black text-[#a8a8b3] uppercase tracking-[0.3em]">START</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-5xl font-black text-white">Free</span>
                  </div>
                  <p className="text-sm text-[#a8a8b3] pt-2 italic">Perfeito para validar a ideia.</p>
                </div>
                
                <ul className="space-y-6 flex-1 mb-10">
                  {[
                    "Até 20 Produtos",
                    "Acesso ao PDV Básico",
                    "Suporte por E-mail",
                    "Exportação em PDF"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold text-[#e1e1e6]">
                       <div className="w-5 h-5 rounded-full bg-[#323238] flex items-center justify-center shrink-0">
                         <div className="w-2 h-2 rounded-full bg-[#a8a8b3]" />
                       </div>
                       {feature}
                    </li>
                  ))}
                </ul>

                <Button asChild variant="outline" className="w-full h-14 border-white/10 text-white hover:bg-white/5 rounded-2xl font-black tracking-widest uppercase text-xs">
                  <Link href="/signup">RESGATAR ACESSO</Link>
                </Button>
              </div>

              {/* PLANO PRO */}
              <div className="bg-[#202024] p-10 rounded-[44px] border-2 border-[#8257e5] flex flex-col h-full transform scale-110 relative shadow-[0_0_60px_-15px_rgba(130,87,229,0.3)]">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#8257e5] text-white text-[10px] font-black uppercase tracking-widest py-2 px-5 rounded-full shadow-lg">
                  MELHOR CUSTO-BENEFÍCIO
                </div>
                
                <div className="space-y-2 mb-10">
                  <h3 className="text-xs font-black text-[#8257e5] uppercase tracking-[0.3em]">PROFISSIONAL</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-xs font-bold text-[#a8a8b3] mb-2">R$</span>
                    <span className="text-6xl font-black text-white">59</span>
                    <span className="text-[#a8a8b3] mb-2 font-bold font-mono">/mês</span>
                  </div>
                  <p className="text-sm text-[#a8a8b3] pt-2">Tudo que você precisa para escalar.</p>
                </div>
                
                <ul className="space-y-6 flex-1 mb-10">
                  {[
                    "Categorias de Itens Ilimitados",
                    "Estoque Preditivo c/ Alertas",
                    "Relatórios Geográficos",
                    "Backup Crítico Diário",
                    "Suporte prioritário via WhatsApp"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold text-white">
                       <div className="w-5 h-5 rounded-full bg-[#8257e5]/20 flex items-center justify-center shrink-0">
                         <CheckCircle2 className="w-3.5 h-3.5 text-[#8257e5]" />
                       </div>
                       {feature}
                    </li>
                  ))}
                </ul>

                <Button asChild className="w-full h-16 bg-[#8257e5] hover:bg-[#996dff] text-white rounded-2xl font-black tracking-[0.15em] uppercase text-xs shadow-xl shadow-[#8257e5]/20 transition-all hover:scale-105 active:scale-95">
                  <Link href="/signup">ASSINAR AGORA</Link>
                </Button>
              </div>

              {/* PLANO ENTERPRISE */}
              <div className="bg-[#121214] p-10 rounded-[40px] border border-white/5 flex flex-col h-full hover:border-white/10 transition-all">
                <div className="space-y-2 mb-10">
                  <h3 className="text-xs font-black text-[#a8a8b3] uppercase tracking-[0.3em]">MULTI-LOJA</h3>
                  <div className="flex items-end gap-1">
                    <span className="text-xs font-bold text-[#a8a8b3] mb-2">R$</span>
                    <span className="text-5xl font-black text-white">149</span>
                    <span className="text-[#a8a8b3] mb-2 font-bold font-mono">/mês</span>
                  </div>
                  <p className="text-sm text-[#a8a8b3] pt-2">Para quem gerencia um império.</p>
                </div>
                
                <ul className="space-y-6 flex-1 mb-10">
                  {[
                    "Consolidação de Dados Multi-Unidade",
                    "Gestão de Franquias",
                    "Acesso Completo via API",
                    "Treinamento de Equipe On-site",
                    "Account Manager Dedicado"
                  ].map((feature, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-bold text-[#e1e1e6]">
                       <div className="w-5 h-5 rounded-full bg-[#323238] flex items-center justify-center shrink-0">
                         <div className="w-2 h-2 rounded-full bg-[#a8a8b3]" />
                       </div>
                       {feature}
                    </li>
                  ))}
                </ul>

                <Button asChild variant="outline" className="w-full h-14 border-white/10 text-white hover:bg-white/5 rounded-2xl font-black tracking-widest uppercase text-xs">
                   <a href="mailto:vendas@lanchonetesys.com">CONTATAR TIME</a>
                </Button>
              </div>

            </div>
          </div>
        </section>

        {/* SOCIAL PROOF */}
        <section className="py-24 max-w-7xl mx-auto px-6">
           <div className="bg-gradient-to-r from-[#8257e5]/10 via-[#202024] to-[#121214] rounded-[50px] p-12 md:p-20 border border-white/5 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 space-y-6">
                 <div className="flex gap-1">
                    {[1,2,3,4,5].map(i => <Star key={i} className="w-5 h-5 text-[#fba94c] fill-[#fba94c]" />)}
                 </div>
                 <h2 className="text-3xl md:text-5xl font-black text-white leading-tight">
                    "O LanchoneteSys mudou o jogo para nós. Reduzimos o tempo de fila em 40%."
                 </h2>
                 <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-slate-700 overflow-hidden border-2 border-[#8257e5]" />
                    <div>
                       <p className="font-bold text-white uppercase tracking-widest text-xs">Carlos Eduardo</p>
                       <p className="text-[#a8a8b3] text-xs">Fundador da MegaBurger Tech</p>
                    </div>
                 </div>
              </div>
              <div className="flex gap-8 items-center">
                 <div className="text-center">
                    <p className="text-4xl font-black text-white">5k+</p>
                    <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-[0.2em] mt-1">Negócios</p>
                 </div>
                 <div className="w-[1px] h-12 bg-white/10" />
                 <div className="text-center">
                    <p className="text-4xl font-black text-white">99%</p>
                    <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-[0.2em] mt-1">Uptime</p>
                 </div>
              </div>
           </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="bg-[#09090a] py-24 px-6 border-t border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 relative z-10">
          <div className="md:col-span-1 space-y-6">
            <div className="flex items-center gap-3">
              <div className="bg-[#8257e5] p-1.5 rounded-lg shadow-lg shadow-[#8257e5]/20">
                <Store className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-black text-white tracking-tighter">Lanchonete<span className="text-[#8257e5]">Sys</span></span>
            </div>
            <p className="text-[#a8a8b3] text-sm leading-relaxed">
              Transformando a gestão de alimentos com tecnologia de ponta e foco em performance extrema.
            </p>
            <div className="flex gap-4">
               {[1,2,3].map(i => <div key={i} className="w-10 h-10 rounded-xl bg-[#202024] border border-white/5 flex items-center justify-center hover:bg-[#8257e5] hover:text-white transition-all cursor-pointer"><Users className="w-5 h-5" /></div>)}
            </div>
          </div>
          
          <div className="space-y-6">
            <h4 className="text-xs font-black text-white uppercase tracking-[0.4em]">Plataforma</h4>
            <ul className="space-y-4 text-sm font-bold text-[#a8a8b3]">
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Funcionalidades</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Segurança</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Planos de Acesso</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">API para Desenvolvedores</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black text-white uppercase tracking-[0.4em]">Comunidade</h4>
            <ul className="space-y-4 text-sm font-bold text-[#a8a8b3]">
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Fórum de Sucesso</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Cases de Estudo</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Rocketseat Partner Program</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Eventos</a></li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black text-white uppercase tracking-[0.4em]">Jurídico</h4>
            <ul className="space-y-4 text-sm font-bold text-[#a8a8b3]">
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">Contrato de Serviço</a></li>
              <li><a href="#" className="hover:text-[#8257e5] transition-colors">GDPR & LGPD</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] font-bold text-[#a8a8b3] uppercase tracking-widest">
            © {new Date().getFullYear()} LanchoneteSys Enterprise. Construído por <span className="text-[#8257e5] tracking-tighter">Antigravity</span>
          </p>
          <div className="flex gap-3">
             <div className="w-2 h-2 rounded-full bg-[#04d361]" title="Sistemas Operantes" />
             <span className="text-[10px] font-black text-[#04d361] uppercase tracking-widest">Sistemas Operantes</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
