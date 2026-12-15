"use client";

import React from "react";
import { cn } from "@/lib/format";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md";
}

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-1.5 rounded-md font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 focus:outline-none focus:ring-2 focus:ring-[#111827]/15",
        size === "sm" ? "h-8 px-2.5 text-xs" : "h-9 px-3.5 text-sm",
        variant === "primary" &&
          "bg-[#111827] text-white hover:bg-[#1f2937] active:bg-[#030712]",
        variant === "secondary" &&
          "bg-white text-[#111827] border border-[#E5E7EB] hover:bg-[#F9FAFB]",
        variant === "ghost" &&
          "bg-transparent text-[#6B7280] hover:text-[#111827] hover:bg-[#F3F4F6]",
        variant === "danger" &&
          "bg-white text-[#B91C1C] border border-[#E5E7EB] hover:bg-[#FEF2F2] hover:border-[#FECACA]",
        className
      )}
      {...props}
    />
  );
}
