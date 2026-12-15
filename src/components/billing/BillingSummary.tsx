"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { PLANS } from "@/data/seed";
import { formatCurrency } from "@/lib/format";
import type { SubscriptionState } from "@/types";

export interface BillingSummaryProps {
  subscription: SubscriptionState;
  seatsUsed: number;
  onChangePlanClick: () => void;
}

export function BillingSummary({
  subscription,
  seatsUsed,
  onChangePlanClick,
}: BillingSummaryProps) {
  const activePlan = PLANS.find((p) => p.id === subscription.plan) ?? PLANS[1];
  const pricePerMonth =
    subscription.cycle === "yearly" ? activePlan.yearlyPrice : activePlan.monthlyPrice;
  const seatPercent = Math.min(100, Math.round((seatsUsed / subscription.seatLimit) * 100));

  return (
    <Card>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="text-xs font-medium text-[#6B7280]">Current plan</div>
          <div className="mt-1 flex items-baseline gap-2.5">
            <h2 className="text-lg font-semibold text-[#111827]">{activePlan.name}</h2>
            <span className="text-sm text-[#6B7280] tabular-nums">
              {formatCurrency(pricePerMonth)} / mo
              {subscription.cycle === "yearly" ? " (billed yearly)" : ""}
            </span>
          </div>
        </div>
        <Button variant="primary" onClick={onChangePlanClick}>
          Change plan
        </Button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#E5E7EB] pt-5 sm:grid-cols-3">
        <div>
          <div className="text-xs text-[#6B7280]">Next billing date</div>
          <div className="mt-1 text-sm font-medium text-[#111827] tabular-nums">
            {subscription.nextBillingDate}
          </div>
        </div>
        <div>
          <div className="text-xs text-[#6B7280]">Billing cycle</div>
          <div className="mt-1 text-sm font-medium text-[#111827] capitalize">
            {subscription.cycle}
          </div>
        </div>
        <div>
          <div className="flex items-center justify-between text-xs text-[#6B7280]">
            <span>Seat usage</span>
            <span className="font-medium text-[#111827] tabular-nums">
              {seatsUsed} / {subscription.seatLimit}
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-[#F3F4F6]">
            <div
              className="h-full rounded-full bg-[#111827]"
              style={{ width: `${seatPercent}%` }}
            />
          </div>
        </div>
      </div>
    </Card>
  );
}
