"use client";

import React, { useState } from "react";
import { FaPhone } from "react-icons/fa";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function LayoutClient({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <Header onMenuClick={() => setSidebarOpen(true)} />

        {/* Page content */}
        <main className="flex-1 p-4 sm:p-10 overflow-auto min-w-0">
          {children}
        </main>
      </div>

      {/* FAB - Phone Call (Mobile only) */}
      <a
        href="tel:09268815878"
        className="md:hidden fixed bottom-6 right-6 w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center z-50 transition-colors"
        aria-label="Phone call"
      >
        <FaPhone className="w-6 h-6" />
      </a>
    </div>
  );
}
