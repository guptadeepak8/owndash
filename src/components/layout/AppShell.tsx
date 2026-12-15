"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { Sidebar } from "@/components/layout/Sidebar";
import { Topbar } from "@/components/layout/Topbar";
import { DemoLogin } from "@/components/layout/DemoLogin";

export function AppShell({ children }: { children: React.ReactNode }) {
  const { state, hydrated } = useDemo();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Keep {children} in the SSR tree so Next.js 16 Cache Components / Instant
  // Navigation validation never sees a dropped route segment during prerender.
  if (!hydrated) {
    return (
      <div className="min-h-screen bg-[#F9FAFB]">
        <div className="hidden" aria-hidden="true">
          {children}
        </div>
      </div>
    );
  }

  if (!state.isAuthenticated) {
    return <DemoLogin />;
  }

  return (
    <div className="flex min-h-screen bg-[#F9FAFB]">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="flex min-w-0 flex-1 flex-col">
        <Topbar onOpenMobile={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
          {children}
        </main>
      </div>
    </div>
  );
}
