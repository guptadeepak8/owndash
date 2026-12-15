"use client";

import React from "react";
import { cn } from "@/lib/format";

export interface SelectOption {
  label: string;
  value: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: SelectOption[];
}

export function Select({ label, id, options, className, ...props }: SelectProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label htmlFor={id} className="text-xs font-medium text-[#374151]">
          {label}
        </label>
      ) : null}
      <select
        id={id}
        className={cn(
          "h-9 rounded-md border border-[#E5E7EB] bg-white px-2.5 text-sm text-[#111827] transition-colors focus:border-[#111827] focus:outline-none focus:ring-2 focus:ring-[#111827]/10 disabled:cursor-not-allowed disabled:bg-[#F9FAFB] disabled:text-[#6B7280]",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
}
