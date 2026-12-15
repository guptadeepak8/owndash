"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import { PageHeader } from "@/components/layout/PageHeader";
import { KpiCard } from "@/components/dashboard/KpiCard";
import { SecondaryMetricsBar } from "@/components/dashboard/SecondaryMetricsBar";
import { RecentActivityCard } from "@/components/dashboard/RecentActivityCard";
import { Card } from "@/components/ui/Card";
import { ANALYTICS_BY_RANGE } from "@/data/seed";
import { cn } from "@/lib/format";
import type { DateRange } from "@/types";

const ChartSkeleton = () => (
  <Card>
    <div className="mb-4 h-4 w-32 rounded bg-[#F3F4F6]" />
    <div className="h-64 w-full rounded bg-[#F9FAFB]" />
  </Card>
);

const RevenueChart = dynamic(() => import("@/components/dashboard/RevenueChart"), {
  ssr: false,
  loading: ChartSkeleton,
});

const MrrMovementChart = dynamic(
  () => import("@/components/dashboard/MrrMovementChart"),
  {
    ssr: false,
    loading: ChartSkeleton,
  }
);

const PlanChart = dynamic(() => import("@/components/dashboard/PlanChart"), {
  ssr: false,
  loading: ChartSkeleton,
});

const RANGES: Array<{ value: DateRange; label: string }> = [
  { value: "7d", label: "7d" },
  { value: "30d", label: "30d" },
  { value: "90d", label: "90d" },
];

export default function OverviewPage() {
  const [range, setRange] = useState<DateRange>("30d");
  const analytics = ANALYTICS_BY_RANGE[range];

  return (
    <div className="space-y-5">
      <PageHeader
        title="Overview"
        actions={
          <div
            className="inline-flex rounded-md border border-[#E5E7EB] bg-white p-0.5"
            role="group"
            aria-label="Date range"
          >
            {RANGES.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setRange(option.value)}
                className={cn(
                  "rounded px-3 py-1 text-xs font-medium transition-colors cursor-pointer tabular-nums",
                  range === option.value
                    ? "bg-[#111827] text-white"
                    : "text-[#6B7280] hover:text-[#111827]"
                )}
              >
                {option.label}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {analytics.kpis.map((metric) => (
          <KpiCard key={metric.label} metric={metric} />
        ))}
      </div>

      <SecondaryMetricsBar metrics={analytics.secondaryMetrics} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RevenueChart
            data={analytics.revenueSeries}
            netDelta={analytics.netMrrDelta}
          />
        </div>
        <div className="lg:col-span-2">
          <MrrMovementChart
            data={analytics.mrrMovement}
            netDelta={analytics.netMrrDelta}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <PlanChart data={analytics.planBreakdown} />
        </div>
        <div className="lg:col-span-3">
          <RecentActivityCard events={analytics.recentEvents} />
        </div>
      </div>
    </div>
  );
}
