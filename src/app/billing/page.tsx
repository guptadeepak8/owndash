"use client";

import React, { useState } from "react";
import { useDemo } from "@/context/DemoContext";
import { PageHeader } from "@/components/layout/PageHeader";
import { BillingSummary } from "@/components/billing/BillingSummary";
import { InvoiceTable } from "@/components/billing/InvoiceTable";
import { PricingModal } from "@/components/billing/PricingModal";

export default function BillingPage() {
  const { state, changePlan } = useDemo();
  const [pricingOpen, setPricingOpen] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader title="Billing" />

      <BillingSummary
        subscription={state.subscription}
        seatsUsed={state.team.length}
        onChangePlanClick={() => setPricingOpen(true)}
      />

      <InvoiceTable invoices={state.invoices} />

      <PricingModal
        open={pricingOpen}
        onClose={() => setPricingOpen(false)}
        currentPlan={state.subscription.plan}
        currentCycle={state.subscription.cycle}
        onSelectPlan={changePlan}
      />
    </div>
  );
}
