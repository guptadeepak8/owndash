"use client";

import React from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/format";
import type { RevenuePoint } from "@/types";

export interface RevenueChartProps {
  data: RevenuePoint[];
  netDelta?: string;
}

export default function RevenueChart({ data, netDelta }: RevenueChartProps) {
  return (
    <Card>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-baseline gap-2.5">
          <h2 className="text-sm font-medium text-[#111827]">Revenue over time</h2>
          {netDelta ? (
            <span className="text-xs font-medium text-[#15803D] tabular-nums">
              {netDelta} net
            </span>
          ) : null}
        </div>
        <div className="flex items-center gap-4 text-xs text-[#6B7280]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3 bg-[#111827]" />
            Current
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-0.5 w-3 border-t border-dashed border-[#9CA3AF]" />
            Prior period
          </span>
        </div>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 8, right: 12, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#F3F4F6" vertical={false} />
            <XAxis
              dataKey="label"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#6B7280" }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#6B7280" }}
              tickFormatter={(value: number) => `$${(value / 1000).toFixed(0)}k`}
              width={48}
              domain={["dataMin - 1200", "dataMax + 600"]}
            />
            <Tooltip
              cursor={{ stroke: "#E5E7EB", strokeWidth: 1 }}
              contentStyle={{
                backgroundColor: "#FFFFFF",
                border: "1px solid #E5E7EB",
                borderRadius: "6px",
                fontSize: "12px",
                boxShadow: "none",
              }}
              labelStyle={{ color: "#6B7280", marginBottom: "4px" }}
              formatter={(value, name) => [
                formatCurrency(Number(value ?? 0)),
                name === "revenue" ? "Current" : "Prior period",
              ]}
            />
            <Line
              type="monotone"
              dataKey="previousRevenue"
              stroke="#D1D5DB"
              strokeWidth={1.5}
              strokeDasharray="3 3"
              dot={false}
              activeDot={{ r: 3, fill: "#9CA3AF", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#111827"
              strokeWidth={1.75}
              dot={false}
              activeDot={{ r: 3.5, fill: "#111827", strokeWidth: 0 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
