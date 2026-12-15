"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { createInitialDemoState, PLANS } from "@/data/seed";
import type { BillingCycle, DemoState, Invoice, PlanTier, Role, TeamMember } from "@/types";

const STORAGE_KEY = "owndash_demo_state_v1";

interface DemoContextValue {
  state: DemoState;
  hydrated: boolean;
  loginAs: (role: Role) => void;
  logout: () => void;
  switchRole: (role: Role) => void;
  resetDemo: () => void;
  inviteMember: (name: string, email: string, role: Role) => void;
  updateMemberRole: (id: string, role: Role) => void;
  removeMember: (id: string) => void;
  changePlan: (plan: PlanTier, cycle: BillingCycle) => void;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<DemoState>(() => createInitialDemoState());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<DemoState>;
        const fallback = createInitialDemoState();
        setState({
          isAuthenticated: Boolean(parsed.isAuthenticated),
          role: parsed.role === "member" ? "member" : "admin",
          customers: Array.isArray(parsed.customers) && parsed.customers.length > 0 ? parsed.customers : fallback.customers,
          team: Array.isArray(parsed.team) && parsed.team.length > 0 ? parsed.team : fallback.team,
          subscription: parsed.subscription ?? fallback.subscription,
          invoices: Array.isArray(parsed.invoices) ? parsed.invoices : fallback.invoices,
        });
      }
    } catch {
      // Ignore malformed localStorage and keep seeded defaults
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state, hydrated]);

  const loginAs = useCallback((role: Role) => {
    setState((prev) => ({ ...prev, isAuthenticated: true, role }));
  }, []);

  const logout = useCallback(() => {
    setState((prev) => ({ ...prev, isAuthenticated: false }));
  }, []);

  const switchRole = useCallback((role: Role) => {
    setState((prev) => ({ ...prev, role }));
  }, []);

  const resetDemo = useCallback(() => {
    const fresh = createInitialDemoState();
    fresh.isAuthenticated = true;
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
    setState(fresh);
  }, []);

  const inviteMember = useCallback((name: string, email: string, role: Role) => {
    const newMember: TeamMember = {
      id: `tm_${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      role,
      lastActive: "Invited",
    };
    setState((prev) => ({
      ...prev,
      team: [newMember, ...prev.team],
    }));
  }, []);

  const updateMemberRole = useCallback((id: string, role: Role) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === id ? { ...m, role } : m)),
    }));
  }, []);

  const removeMember = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.filter((m) => m.id !== id),
    }));
  }, []);

  const changePlan = useCallback((plan: PlanTier, cycle: BillingCycle) => {
    const planDef = PLANS.find((p) => p.id === plan);
    if (!planDef) return;

    const amount = cycle === "yearly" ? planDef.yearlyPrice * 12 : planDef.monthlyPrice;
    const todayFormatted = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(new Date());

    const nextDate = new Date();
    if (cycle === "yearly") {
      nextDate.setFullYear(nextDate.getFullYear() + 1);
    } else {
      nextDate.setMonth(nextDate.getMonth() + 1);
    }
    const nextBillingDate = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(nextDate);

    setState((prev) => {
      const nextNum = prev.invoices.length + 8;
      const newInvoice: Invoice = {
        id: `INV-2026-${String(nextNum).padStart(3, "0")}`,
        date: todayFormatted,
        description: `${planDef.name} Plan — ${cycle === "yearly" ? "Yearly" : "Monthly"}`,
        amount,
        status: "Paid",
      };

      return {
        ...prev,
        subscription: {
          plan,
          cycle,
          nextBillingDate,
          seatLimit: planDef.seatLimit,
        },
        invoices: [newInvoice, ...prev.invoices],
      };
    });
  }, []);

  return (
    <DemoContext.Provider
      value={{
        state,
        hydrated,
        loginAs,
        logout,
        switchRole,
        resetDemo,
        inviteMember,
        updateMemberRole,
        removeMember,
        changePlan,
      }}
    >
      {children}
    </DemoContext.Provider>
  );
}

export function useDemo(): DemoContextValue {
  const ctx = useContext(DemoContext);
  if (!ctx) {
    throw new Error("useDemo must be used within a DemoProvider");
  }
  return ctx;
}
