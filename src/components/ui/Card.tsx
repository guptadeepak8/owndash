import React from "react";
import { cn } from "@/lib/format";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padding?: "none" | "sm" | "md";
}

export function Card({ padding = "md", className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-[#E5E7EB] bg-white",
        padding === "sm" && "p-4",
        padding === "md" && "p-5",
        className
      )}
      {...props}
    />
  );
}
