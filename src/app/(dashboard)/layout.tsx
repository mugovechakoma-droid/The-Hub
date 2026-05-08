"use client"

import { Sidebar } from "@/components/Sidebar";
import { Header } from "@/components/Header";
import { AIAssistant } from "@/components/AIAssistant";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden md:ml-72">
        <Header />
        <main className="flex-1 overflow-y-auto px-6 md:px-10 py-8 scroll-smooth">
          {children}
        </main>
        <AIAssistant />
      </div>
    </div>
  );
}
