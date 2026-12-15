"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useDemo } from "@/context/DemoContext";
import { cn } from "@/lib/format";

const NAV_ITEMS = [
  { href: "/", label: "Overview" },
  { href: "/customers", label: "Customers" },
  { href: "/team", label: "Team" },
  { href: "/billing", label: "Billing" },
];

export interface SidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function Sidebar({ mobileOpen, onCloseMobile }: SidebarProps) {
  const pathname = usePathname();
  const { state, switchRole, resetDemo, logout } = useDemo();

  const activeUser =
    state.role === "admin"
      ? { name: "Sarah Jenkins", email: "sarah@owndash.io" }
      : { name: "Keiko Sato", email: "keiko@owndash.io" };

  const sidebarContent = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-14 items-center justify-between border-b border-[#E5E7EB] px-4">
        <Link
          href="/"
          onClick={onCloseMobile}
          className="text-sm font-semibold tracking-tight text-[#111827]"
        >
          OwnDash
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close navigation"
          className="rounded-md p-1 text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] lg:hidden cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-0.5 px-3 py-4" aria-label="Main navigation">
        {NAV_ITEMS.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={cn(
                "block rounded-md px-3 py-2 text-sm transition-colors",
                isActive
                  ? "bg-[#F3F4F6] font-medium text-[#111827]"
                  : "text-[#6B7280] hover:bg-[#F9FAFB] hover:text-[#111827]"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[#E5E7EB] p-3">
        <div className="mb-3">
          <div className="mb-1.5 text-[11px] font-medium uppercase tracking-wider text-[#6B7280]">
            Role
          </div>
          <div
            className="grid grid-cols-2 rounded-md border border-[#E5E7EB] bg-[#F9FAFB] p-0.5"
            role="group"
            aria-label="Switch demo role"
          >
            <button
              type="button"
              onClick={() => switchRole("admin")}
              className={cn(
                "rounded py-1 text-xs font-medium transition-colors cursor-pointer",
                state.role === "admin"
                  ? "bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                  : "text-[#6B7280] hover:text-[#111827]"
              )}
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => switchRole("member")}
              className={cn(
                "rounded py-1 text-xs font-medium transition-colors cursor-pointer",
                state.role === "member"
                  ? "bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                  : "text-[#6B7280] hover:text-[#111827]"
              )}
            >
              Member
            </button>
          </div>
        </div>

        <div className="mb-2.5 px-0.5">
          <div className="truncate text-xs font-medium text-[#111827]">{activeUser.name}</div>
          <div className="truncate text-xs text-[#6B7280]">{activeUser.email}</div>
        </div>

        <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-2.5 px-0.5">
          <button
            type="button"
            onClick={resetDemo}
            className="text-xs text-[#6B7280] hover:text-[#111827] cursor-pointer"
          >
            Reset demo
          </button>
          <button
            type="button"
            onClick={logout}
            className="text-xs text-[#6B7280] hover:text-[#111827] cursor-pointer"
          >
            Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden w-56 shrink-0 border-r border-[#E5E7EB] lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile slide-over sidebar */}
      {mobileOpen ? (
        <div className="fixed inset-0 z-40 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/25"
            aria-hidden="true"
            onClick={onCloseMobile}
          />
          <aside className="relative z-50 w-60 max-w-[80vw] border-r border-[#E5E7EB] bg-white">
            {sidebarContent}
          </aside>
        </div>
      ) : null}
    </>
  );
}
