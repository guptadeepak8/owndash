"use client";

import React from "react";
import { useDemo } from "@/context/DemoContext";
import { PageHeader } from "@/components/layout/PageHeader";
import { DataTable } from "@/components/table/DataTable";

export default function CustomersPage() {
  const { state } = useDemo();

  return (
    <div>
      <PageHeader title="Customers" />
      <DataTable customers={state.customers} />
    </div>
  );
}
