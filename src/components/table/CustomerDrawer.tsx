"use client";

import React from "react";
import { Drawer } from "@/components/ui/Drawer";
import { formatCurrency, formatShortDate } from "@/lib/format";
import type { Customer, CustomerStatus, PaymentRecord } from "@/types";

const STATUS_DOT: Record<CustomerStatus, string> = {
  Active: "bg-[#16A34A]",
  Trialing: "bg-[#2563EB]",
  "Past due": "bg-[#D97706]",
  Canceled: "bg-[#9CA3AF]",
};

const PAYMENT_TEXT: Record<PaymentRecord["status"], string> = {
  Paid: "text-[#15803D]",
  Failed: "text-[#B91C1C]",
  Refunded: "text-[#6B7280]",
};

export interface CustomerDrawerProps {
  customer: Customer | null;
  onClose: () => void;
}

export function CustomerDrawer({ customer, onClose }: CustomerDrawerProps) {
  return (
    <Drawer
      open={Boolean(customer)}
      onClose={onClose}
      title={customer?.company ?? ""}
      subtitle={customer?.email}
    >
      {customer ? (
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-4 border-b border-[#E5E7EB] pb-5">
            <div>
              <div className="text-xs text-[#6B7280]">Status</div>
              <div className="mt-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#111827]">
                <span className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[customer.status]}`} />
                {customer.status}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6B7280]">Monthly recurring</div>
              <div className="mt-1 text-sm font-medium text-[#111827] tabular-nums">
                {formatCurrency(customer.mrr)}
              </div>
            </div>
            <div>
              <div className="text-xs text-[#6B7280]">Plan</div>
              <div className="mt-1 text-sm text-[#111827]">{customer.plan}</div>
            </div>
            <div>
              <div className="text-xs text-[#6B7280]">Seats</div>
              <div className="mt-1 text-sm text-[#111827] tabular-nums">
                {customer.seats}
              </div>
            </div>
          </div>

          <div className="space-y-2.5 border-b border-[#E5E7EB] pb-5">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#6B7280]">
              Account details
            </h3>
            <dl className="space-y-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7280]">Customer ID</dt>
                <dd className="font-mono text-xs text-[#111827]">{customer.id}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7280]">Primary contact</dt>
                <dd className="text-[#111827]">{customer.contactName}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7280]">Location</dt>
                <dd className="text-[#111827]">{customer.location}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#6B7280]">Joined</dt>
                <dd className="text-[#111827] tabular-nums">
                  {formatShortDate(customer.joinedDate)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-medium uppercase tracking-wider text-[#6B7280]">
              Recent payments
            </h3>
            <div className="divide-y divide-[#E5E7EB] rounded-md border border-[#E5E7EB]">
              {customer.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between px-3.5 py-2.5 text-sm"
                >
                  <div>
                    <div className="font-medium text-[#111827] tabular-nums">
                      {formatCurrency(payment.amount)}
                    </div>
                    <div className="text-xs text-[#6B7280]">
                      {formatShortDate(payment.date)} · {payment.method}
                    </div>
                  </div>
                  <span className={`text-xs font-medium ${PAYMENT_TEXT[payment.status]}`}>
                    {payment.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </Drawer>
  );
}
