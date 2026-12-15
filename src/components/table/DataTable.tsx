"use client";

import React, { useMemo, useState } from "react";
import { ArrowDown, ArrowUp, ArrowUpDown, Search } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Select } from "@/components/ui/Select";
import { TablePagination } from "@/components/table/TablePagination";
import { CustomerDrawer } from "@/components/table/CustomerDrawer";
import { useDebounce } from "@/hooks/useDebounce";
import { formatCurrency, formatShortDate } from "@/lib/format";
import type { Customer, CustomerStatus, PlanTier } from "@/types";

type SortField = "company" | "plan" | "mrr" | "status" | "joinedDate";
type SortDir = "asc" | "desc";

const STATUS_DOT: Record<CustomerStatus, string> = {
  Active: "bg-[#16A34A]",
  Trialing: "bg-[#2563EB]",
  "Past due": "bg-[#D97706]",
  Canceled: "bg-[#9CA3AF]",
};

const PLAN_OPTIONS = [
  { label: "All plans", value: "all" },
  { label: "Starter", value: "Starter" },
  { label: "Growth", value: "Growth" },
  { label: "Scale", value: "Scale" },
];

const STATUS_OPTIONS = [
  { label: "All statuses", value: "all" },
  { label: "Active", value: "Active" },
  { label: "Trialing", value: "Trialing" },
  { label: "Past due", value: "Past due" },
  { label: "Canceled", value: "Canceled" },
];

const PAGE_SIZE = 10;

export interface DataTableProps {
  customers: Customer[];
}

export function DataTable({ customers }: DataTableProps) {
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState<"all" | PlanTier>("all");
  const [statusFilter, setStatusFilter] = useState<"all" | CustomerStatus>("all");
  const [sortField, setSortField] = useState<SortField>("mrr");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  const debouncedSearch = useDebounce(search.trim().toLowerCase(), 180);

  const filteredAndSorted = useMemo(() => {
    const filtered = customers.filter((customer) => {
      if (planFilter !== "all" && customer.plan !== planFilter) return false;
      if (statusFilter !== "all" && customer.status !== statusFilter) return false;
      if (debouncedSearch) {
        const haystack =
          `${customer.company} ${customer.email} ${customer.contactName}`.toLowerCase();
        if (!haystack.includes(debouncedSearch)) return false;
      }
      return true;
    });

    const sorted = [...filtered].sort((a, b) => {
      let comparison = 0;
      if (sortField === "mrr") {
        comparison = a.mrr - b.mrr;
      } else {
        comparison = a[sortField].localeCompare(b[sortField]);
      }
      return sortDir === "asc" ? comparison : -comparison;
    });

    return sorted;
  }, [customers, planFilter, statusFilter, debouncedSearch, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredAndSorted.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);

  const paginatedRows = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAndSorted.slice(start, start + PAGE_SIZE);
  }, [filteredAndSorted, safePage]);

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDir((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDir(field === "mrr" || field === "joinedDate" ? "desc" : "asc");
    }
    setPage(1);
  };

  const renderSortIcon = (field: SortField) => {
    if (sortField !== field) {
      return <ArrowUpDown className="h-3 w-3 text-[#9CA3AF]" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp className="h-3 w-3 text-[#111827]" />
    ) : (
      <ArrowDown className="h-3 w-3 text-[#111827]" />
    );
  };

  return (
    <>
      <Card padding="none">
        <div className="flex flex-col gap-3 border-b border-[#E5E7EB] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#9CA3AF]" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Search company or email"
              aria-label="Search customers"
              className="h-9 w-full rounded-md border border-[#E5E7EB] bg-white pl-8 pr-3 text-sm text-[#111827] placeholder:text-[#9CA3AF] focus:border-[#111827] focus:outline-none focus:ring-2 focus:ring-[#111827]/10"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              aria-label="Filter by plan"
              value={planFilter}
              onChange={(e) => {
                setPlanFilter(e.target.value as "all" | PlanTier);
                setPage(1);
              }}
              options={PLAN_OPTIONS}
            />
            <Select
              aria-label="Filter by status"
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value as "all" | CustomerStatus);
                setPage(1);
              }}
              options={STATUS_OPTIONS}
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F9FAFB] text-xs font-medium text-[#6B7280]">
                <th className="px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => handleSort("company")}
                    className="inline-flex items-center gap-1 hover:text-[#111827] cursor-pointer"
                  >
                    Company {renderSortIcon("company")}
                  </button>
                </th>
                <th className="px-4 py-2.5">Email</th>
                <th className="px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => handleSort("plan")}
                    className="inline-flex items-center gap-1 hover:text-[#111827] cursor-pointer"
                  >
                    Plan {renderSortIcon("plan")}
                  </button>
                </th>
                <th className="px-4 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("mrr")}
                    className="inline-flex items-center justify-end gap-1 hover:text-[#111827] cursor-pointer"
                  >
                    MRR {renderSortIcon("mrr")}
                  </button>
                </th>
                <th className="px-4 py-2.5">
                  <button
                    type="button"
                    onClick={() => handleSort("status")}
                    className="inline-flex items-center gap-1 hover:text-[#111827] cursor-pointer"
                  >
                    Status {renderSortIcon("status")}
                  </button>
                </th>
                <th className="px-4 py-2.5 text-right">
                  <button
                    type="button"
                    onClick={() => handleSort("joinedDate")}
                    className="inline-flex items-center justify-end gap-1 hover:text-[#111827] cursor-pointer"
                  >
                    Joined {renderSortIcon("joinedDate")}
                  </button>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              {paginatedRows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-sm text-[#6B7280]"
                  >
                    No matching customers.
                  </td>
                </tr>
              ) : (
                paginatedRows.map((customer) => (
                  <tr
                    key={customer.id}
                    onClick={() => setSelectedCustomer(customer)}
                    className="cursor-pointer transition-colors hover:bg-[#F9FAFB]"
                  >
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-[#111827]">
                      {customer.company}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#6B7280]">
                      {customer.email}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-[#111827]">
                      {customer.plan}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right font-medium text-[#111827] tabular-nums">
                      {formatCurrency(customer.mrr)}
                    </td>
                    <td className="whitespace-nowrap px-4 py-3">
                      <span className="inline-flex items-center gap-1.5 text-xs text-[#111827]">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${STATUS_DOT[customer.status]}`}
                        />
                        {customer.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-right text-[#6B7280] tabular-nums">
                      {formatShortDate(customer.joinedDate)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <TablePagination
          page={safePage}
          pageSize={PAGE_SIZE}
          totalItems={filteredAndSorted.length}
          onPageChange={setPage}
        />
      </Card>

      <CustomerDrawer
        customer={selectedCustomer}
        onClose={() => setSelectedCustomer(null)}
      />
    </>
  );
}
