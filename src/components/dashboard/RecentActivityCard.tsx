import React from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/format";
import type { RecentEvent } from "@/types";

export interface RecentActivityCardProps {
  events: RecentEvent[];
}

export function RecentActivityCard({ events }: RecentActivityCardProps) {
  return (
    <Card padding="none" className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-[#E5E7EB] px-4 py-3.5 sm:px-5">
        <h2 className="text-sm font-medium text-[#111827]">Recent subscription activity</h2>
        <Link
          href="/customers"
          className="text-xs font-medium text-[#6B7280] hover:text-[#111827]"
        >
          View customers
        </Link>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#6B7280]">
              <th className="px-4 py-2 sm:px-5">Account</th>
              <th className="px-4 py-2">Event</th>
              <th className="px-4 py-2">Plan</th>
              <th className="px-4 py-2 text-right">Impact</th>
              <th className="px-4 py-2 text-right sm:px-5">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {events.map((item) => (
              <tr key={item.id} className="hover:bg-[#F9FAFB]">
                <td className="whitespace-nowrap px-4 py-2.5 font-medium text-[#111827] sm:px-5">
                  {item.company}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 text-xs text-[#6B7280]">
                  {item.event}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 text-xs text-[#111827]">
                  {item.plan}
                </td>
                <td
                  className={`whitespace-nowrap px-4 py-2.5 text-right text-xs font-medium tabular-nums ${
                    item.type === "positive"
                      ? "text-[#15803D]"
                      : item.type === "negative"
                        ? "text-[#B91C1C]"
                        : "text-[#6B7280]"
                  }`}
                >
                  {item.amount === 0
                    ? "$0"
                    : `${item.amount > 0 ? "+" : ""}${formatCurrency(item.amount)}`}
                </td>
                <td className="whitespace-nowrap px-4 py-2.5 text-right text-xs text-[#6B7280] tabular-nums sm:px-5">
                  {item.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
