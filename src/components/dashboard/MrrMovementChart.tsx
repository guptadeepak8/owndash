"use client";

import React from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/format";
import type { MrrMovementPoint } from "@/types";

export interface MrrMovementChartProps {
  data: MrrMovementPoint[];
  netDelta: string;
}

export default function MrrMovementChart({ data, netDelta }: MrrMovementChartProps) {
  return (
    <Card>
      <div className="mb-4 flex items-center justify-between gap-2">
        <h2 className="text-sm font-medium text-[#111827]">MRR movement</h2>
        <span className="text-xs font-medium text-[#111827] tabular-nums">
          Net {netDelta}
        </span>
      </div>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid stroke="#F3F4F6" vertical={false} />
            <XAxis
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#6B7280" }}
              dy={8}
            />
            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{ fontSize: 12, fill: "#6B7280" }}
              tickFormatter={(value: number) =>
                value === 0 ? "$0" : `${value < 0 ? "-" : ""}$${Math.abs(value)}`
              }
              width={52}
            />
            <ReferenceLine y={0} stroke="#E5E7EB" />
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
              formatter={(value) => {
                const num = Number(value ?? 0);
                const prefix = num > 0 ? "+" : "";
                return [`${prefix}${formatCurrency(num)}`, "MRR"];
              }}
            />
            <Bar dataKey="amount" radius={[3, 3, 0, 0]} maxBarSize={36}>
              {data.map((entry) => (
                <Cell
                  key={entry.category}
                  fill={entry.amount >= 0 ? "#111827" : "#9CA3AF"}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
