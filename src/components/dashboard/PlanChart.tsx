"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/format";
import type { PlanBreakdownPoint } from "@/types";

export interface PlanChartProps {
  data: PlanBreakdownPoint[];
}

export default function PlanChart({ data }: PlanChartProps) {
  return (
    <Card className="flex h-full flex-col justify-between">
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-medium text-[#111827]">Plan breakdown</h2>
          <span className="text-xs text-[#6B7280]">MRR by tier</span>
        </div>
        <div className="h-44 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data}
              layout="vertical"
              margin={{ top: 4, right: 16, left: 0, bottom: 0 }}
              barCategoryGap="28%"
            >
              <CartesianGrid stroke="#F3F4F6" horizontal={false} />
              <XAxis
                type="number"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#6B7280" }}
                tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
              />
              <YAxis
                type="category"
                dataKey="plan"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: "#111827" }}
                width={58}
              />
              <Tooltip
                cursor={{ fill: "#F9FAFB" }}
                contentStyle={{
                  backgroundColor: "#FFFFFF",
                  border: "1px solid #E5E7EB",
                  borderRadius: "6px",
                  fontSize: "12px",
                  boxShadow: "none",
                }}
                labelStyle={{ color: "#111827", fontWeight: 500, marginBottom: "2px" }}
                formatter={(value) => [formatCurrency(Number(value ?? 0)), "MRR"]}
              />
              <Bar dataKey="revenue" fill="#111827" radius={[0, 4, 4, 0]} maxBarSize={24} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="mt-4 divide-y divide-[#E5E7EB] border-t border-[#E5E7EB] text-xs">
        {data.map((row) => (
          <div key={row.plan} className="flex items-center justify-between py-2">
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#111827]">{row.plan}</span>
              <span className="text-[#6B7280] tabular-nums">{row.customers} accounts</span>
            </div>
            <div className="flex items-center gap-3 tabular-nums">
              <span className="text-[#6B7280]">{row.share}%</span>
              <span className="w-16 text-right font-medium text-[#111827]">
                {formatCurrency(row.revenue)}
              </span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
