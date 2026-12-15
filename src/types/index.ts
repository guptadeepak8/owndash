export type Role = "admin" | "member";

export type DateRange = "7d" | "30d" | "90d";

export type PlanTier = "Starter" | "Growth" | "Scale";

export type BillingCycle = "monthly" | "yearly";

export type CustomerStatus = "Active" | "Trialing" | "Past due" | "Canceled";

export interface PaymentRecord {
  id: string;
  date: string;
  amount: number;
  status: "Paid" | "Failed" | "Refunded";
  method: string;
}

export interface Customer {
  id: string;
  company: string;
  contactName: string;
  email: string;
  plan: PlanTier;
  mrr: number;
  status: CustomerStatus;
  joinedDate: string; // ISO YYYY-MM-DD
  seats: number;
  location: string;
  payments: PaymentRecord[];
}

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: Role;
  lastActive: string;
}

export interface Invoice {
  id: string;
  date: string;
  description: string;
  amount: number;
  status: "Paid" | "Open";
}

export interface PlanDefinition {
  id: PlanTier;
  name: PlanTier;
  monthlyPrice: number;
  yearlyPrice: number;
  seatLimit: number;
  summary: string;
  features: string[];
}

export interface SubscriptionState {
  plan: PlanTier;
  cycle: BillingCycle;
  nextBillingDate: string;
  seatLimit: number;
}

export interface KpiMetric {
  label: string;
  value: string;
  delta: string;
  subtext: string;
  trend: "up" | "down" | "neutral";
  positiveIsGood?: boolean;
  sparkline: number[];
}

export interface SecondaryMetric {
  label: string;
  value: string;
  detail: string;
  delta?: string;
  isGood?: boolean;
}

export interface RevenuePoint {
  label: string;
  revenue: number;
  previousRevenue: number;
}

export interface MrrMovementPoint {
  category: "New" | "Expansion" | "Contraction" | "Churned";
  amount: number;
}

export interface PlanBreakdownPoint {
  plan: PlanTier;
  revenue: number;
  customers: number;
  share: number;
}

export interface RecentEvent {
  id: string;
  company: string;
  event: string;
  plan: PlanTier;
  amount: number;
  date: string;
  type: "positive" | "negative" | "neutral";
}

export interface AnalyticsRangeData {
  kpis: KpiMetric[];
  secondaryMetrics: SecondaryMetric[];
  netMrrDelta: string;
  revenueSeries: RevenuePoint[];
  mrrMovement: MrrMovementPoint[];
  planBreakdown: PlanBreakdownPoint[];
  recentEvents: RecentEvent[];
}

export interface DemoState {
  isAuthenticated: boolean;
  role: Role;
  customers: Customer[];
  team: TeamMember[];
  subscription: SubscriptionState;
  invoices: Invoice[];
}
