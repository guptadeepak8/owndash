import React from "react";
import { Card } from "@/components/ui/Card";
import type { SecondaryMetric } from "@/types";

export interface SecondaryMetricsBarProps {
  metrics: SecondaryMetric[];
}

export function SecondaryMetricsBar({ metrics }: SecondaryMetricsBarProps) {
  return (
    <Card padding="none">
      <div className="grid grid-cols-1 divide-y divide-[#E5E7EB] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {metrics.map((item, idx) => (
          <div
            key={item.label}
            className={`px-4 py-3.5 sm:px-5 ${
              idx >= 2 ? "sm:border-t sm:border-[#E5E7EB] lg:border-t-0" : ""
            } ${idx % 2 === 1 ? "sm:border-l sm:border-[#E5E7EB] lg:border-l-0" : ""}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[#6B7280]">{item.label}</span>
              {item.delta ? (
                <span
                  className={`text-xs font-medium tabular-nums ${
                    item.isGood === false ? "text-[#B91C1C]" : "text-[#15803D]"
                  }`}
                >
                  {item.delta}
                </span>
              ) : null}
            </div>
            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <span className="text-lg font-semibold tracking-tight text-[#111827] tabular-nums">
                {item.value}
              </span>
              <span className="truncate text-xs text-[#6B7280]">{item.detail}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
