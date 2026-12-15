import React from "react";
import { Card } from "@/components/ui/Card";
import type { KpiMetric } from "@/types";

export interface KpiCardProps {
  metric: KpiMetric;
}

function MiniSparkline({ values }: { values: number[] }) {
  if (values.length < 2) return null;
  const width = 64;
  const height = 22;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;

  const points = values
    .map((val, idx) => {
      const x = (idx / (values.length - 1)) * width;
      const y = height - 2 - ((val - min) / span) * (height - 4);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(" ");

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="shrink-0 overflow-visible"
      aria-hidden="true"
    >
      <polyline
        fill="none"
        stroke="#111827"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
      />
    </svg>
  );
}

export function KpiCard({ metric }: KpiCardProps) {
  const isGood =
    metric.trend === "neutral"
      ? true
      : metric.positiveIsGood === false
        ? metric.trend === "down"
        : metric.trend === "up";

  return (
    <Card className="flex flex-col justify-between p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2">
        <div className="text-xs font-medium text-[#6B7280]">{metric.label}</div>
        <span
          className={`text-xs font-medium tabular-nums ${
            isGood ? "text-[#15803D]" : "text-[#B91C1C]"
          }`}
        >
          {metric.delta}
        </span>
      </div>

      <div className="mt-3 flex items-end justify-between gap-3">
        <div className="min-w-0">
          <div className="text-2xl font-semibold tracking-tight text-[#111827] tabular-nums">
            {metric.value}
          </div>
          <div className="mt-1 truncate text-xs text-[#6B7280] tabular-nums">
            {metric.subtext}
          </div>
        </div>
        <MiniSparkline values={metric.sparkline} />
      </div>
    </Card>
  );
}
