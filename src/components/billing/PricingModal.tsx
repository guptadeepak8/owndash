"use client";

import React, { useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { PLANS } from "@/data/seed";
import { cn, formatCurrency } from "@/lib/format";
import type { BillingCycle, PlanTier } from "@/types";

export interface PricingModalProps {
  open: boolean;
  onClose: () => void;
  currentPlan: PlanTier;
  currentCycle: BillingCycle;
  onSelectPlan: (plan: PlanTier, cycle: BillingCycle) => void;
}

export function PricingModal({
  open,
  onClose,
  currentPlan,
  currentCycle,
  onSelectPlan,
}: PricingModalProps) {
  const [cycle, setCycle] = useState<BillingCycle>(currentCycle);
  const [submittingPlan, setSubmittingPlan] = useState<PlanTier | null>(null);

  const handleSelect = async (planId: PlanTier) => {
    setSubmittingPlan(planId);
    try {
      const response = await fetch("/api/billing/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan: planId, cycle }),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          mode?: "stripe" | "demo";
          url?: string;
        };
        if (data.mode === "stripe" && data.url) {
          window.location.href = data.url;
          return;
        }
      }
    } catch {
      // Fallback cleanly to local demo update
    } finally {
      setSubmittingPlan(null);
    }

    onSelectPlan(planId, cycle);
    onClose();
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Change plan"
      maxWidthClass="max-w-3xl"
    >
      <div className="mb-5 flex items-center justify-between gap-4">
        <div
          className="inline-flex rounded-md border border-[#E5E7EB] bg-[#F9FAFB] p-0.5"
          role="group"
          aria-label="Billing interval"
        >
          <button
            type="button"
            onClick={() => setCycle("monthly")}
            className={cn(
              "rounded px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              cycle === "monthly"
                ? "bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                : "text-[#6B7280] hover:text-[#111827]"
            )}
          >
            Monthly
          </button>
          <button
            type="button"
            onClick={() => setCycle("yearly")}
            className={cn(
              "rounded px-3 py-1 text-xs font-medium transition-colors cursor-pointer",
              cycle === "yearly"
                ? "bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.05)]"
                : "text-[#6B7280] hover:text-[#111827]"
            )}
          >
            Yearly (20% off)
          </button>
        </div>
        <span className="text-xs text-[#6B7280]">
          Updates take effect immediately.
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {PLANS.map((plan) => {
          const isCurrent = plan.id === currentPlan && cycle === currentCycle;
          const unitPrice =
            cycle === "yearly" ? plan.yearlyPrice : plan.monthlyPrice;

          return (
            <div
              key={plan.id}
              className={cn(
                "flex flex-col justify-between rounded-lg border p-4",
                isCurrent ? "border-[#111827] bg-[#F9FAFB]" : "border-[#E5E7EB] bg-white"
              )}
            >
              <div>
                <div className="text-sm font-semibold text-[#111827]">{plan.name}</div>
                <p className="mt-1 text-xs text-[#6B7280]">{plan.summary}</p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-2xl font-semibold tracking-tight text-[#111827] tabular-nums">
                    {formatCurrency(unitPrice)}
                  </span>
                  <span className="text-xs text-[#6B7280]">/ month</span>
                </div>
                {cycle === "yearly" ? (
                  <div className="mt-0.5 text-xs text-[#6B7280] tabular-nums">
                    {formatCurrency(unitPrice * 12)} billed annually
                  </div>
                ) : null}

                <ul className="mt-4 space-y-2 border-t border-[#E5E7EB] pt-4 text-xs text-[#374151]">
                  {plan.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <Button
                  variant={isCurrent ? "secondary" : "primary"}
                  className="w-full"
                  disabled={isCurrent || submittingPlan !== null}
                  onClick={() => handleSelect(plan.id)}
                >
                  {isCurrent
                    ? "Current plan"
                    : submittingPlan === plan.id
                      ? "Updating..."
                      : `Select ${plan.name}`}
                </Button>
              </div>
            </div>
          );
        })}
      </div>
    </Modal>
  );
}
