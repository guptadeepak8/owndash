import React from "react";
import { Card } from "@/components/ui/Card";
import { formatCurrency } from "@/lib/format";
import type { Invoice } from "@/types";

export interface InvoiceTableProps {
  invoices: Invoice[];
}

export function InvoiceTable({ invoices }: InvoiceTableProps) {
  return (
    <Card padding="none">
      <div className="border-b border-[#E5E7EB] px-4 py-3">
        <h2 className="text-sm font-medium text-[#111827]">Invoice history</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#6B7280]">
              <th className="px-4 py-2.5">Invoice</th>
              <th className="px-4 py-2.5">Date</th>
              <th className="px-4 py-2.5">Description</th>
              <th className="px-4 py-2.5 text-right">Amount</th>
              <th className="px-4 py-2.5 text-right">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5E7EB]">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="hover:bg-[#F9FAFB]">
                <td className="whitespace-nowrap px-4 py-3 font-mono text-xs text-[#111827]">
                  {invoice.id}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-[#6B7280] tabular-nums">
                  {invoice.date}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-[#111827]">
                  {invoice.description}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-[#111827] tabular-nums">
                  {formatCurrency(invoice.amount)}
                </td>
                <td className="whitespace-nowrap px-4 py-3 text-right">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#111827]">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        invoice.status === "Paid" ? "bg-[#16A34A]" : "bg-[#D97706]"
                      }`}
                    />
                    {invoice.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
