'use client';

import { Sidebar } from "@/components/layout/sidebar";
import { DashboardHeader } from "@/components/layout/header";
import { useStore } from "@/store/useStore";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const { user } = useStore();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!user.isAuthenticated) {
      router.push('/login');
    }
  }, [user.isAuthenticated, router]);

  if (!mounted || !user.isAuthenticated) {
    return null; // Evita flash de conteúdo protegido
  }

  return (
    <div className="flex flex-col md:flex-row h-screen h-[100dvh] overflow-hidden bg-[#09090a] text-[#e1e1e6] w-full">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <DashboardHeader />
        <main className="flex-1 overflow-y-auto w-full p-4 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
