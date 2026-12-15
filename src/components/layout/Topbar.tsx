"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useDemo } from "@/context/DemoContext";

const PAGE_TITLES: Record<string, string> = {
  "/": "Overview",
  "/customers": "Customers",
  "/team": "Team",
  "/billing": "Billing",
};

export interface TopbarProps {
  onOpenMobile: () => void;
}

export function Topbar({ onOpenMobile }: TopbarProps) {
  const pathname = usePathname();
  const { state } = useDemo();
  const title = PAGE_TITLES[pathname] ?? "Overview";

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-[#E5E7EB] bg-white px-4 sm:px-6">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onOpenMobile}
          aria-label="Open navigation"
          className="rounded-md p-1.5 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] lg:hidden cursor-pointer"
        >
          <Menu className="h-4 w-4" />
        </button>
        <span className="text-sm font-medium text-[#111827]">{title}</span>
      </div>

      <div className="flex items-center gap-3 text-xs text-[#6B7280]">
        <span className="inline-flex items-center gap-1.5">
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              state.role === "admin" ? "bg-[#111827]" : "bg-[#9CA3AF]"
            }`}
          />
          {state.role === "admin" ? "Admin" : "Member"}
        </span>
      </div>
    </header>
  );
}
