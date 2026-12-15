"use client";

import React from "react";
import { cn } from "@/lib/format";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, id, className, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={id} className="text-xs font-medium text-[#374151]">
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={cn(
          "h-9 w-full rounded-md border border-[#E5E7EB] bg-white px-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] transition-colors focus:border-[#111827] focus:outline-none focus:ring-2 focus:ring-[#111827]/10 disabled:cursor-not-allowed disabled:bg-[#F9FAFB] disabled:text-[#6B7280]",
          className
        )}
        {...props}
      />
    </div>
  );
}
