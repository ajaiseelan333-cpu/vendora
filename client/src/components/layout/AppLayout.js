"use client";

import { usePathname } from 'next/navigation';
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import Chatbot from "../Chatbot";

export default function AppLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/signup';

  if (isAuthPage) {
    return (
      <main className="min-h-screen bg-background flex flex-col items-center justify-center p-4">
        {children}
      </main>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-background w-full">
      <Sidebar />
      <div className="flex flex-col flex-1 overflow-hidden w-full">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-6 w-full">
          {children}
        </main>
      </div>
      <Chatbot />
    </div>
  );
}
