import type {
  AnalyticsRangeData,
  Customer,
  CustomerStatus,
  DateRange,
  DemoState,
  Invoice,
  PaymentRecord,
  PlanDefinition,
  PlanTier,
  SubscriptionState,
  TeamMember,
} from "@/types";

export const PLANS: PlanDefinition[] = [
  {
    id: "Starter",
    name: "Starter",
    monthlyPrice: 49,
    yearlyPrice: 39,
    seatLimit: 5,
    summary: "Core reporting and billing for small teams.",
    features: [
      "Up to 5 team members",
      "90-day event retention",
      "Standard CSV exports",
      "Email support",
    ],
  },
  {
    id: "Growth",
    name: "Growth",
    monthlyPrice: 149,
    yearlyPrice: 119,
    seatLimit: 15,
    summary: "Role controls and analytics for scaling operations.",
    features: [
      "Up to 15 team members",
      "1-year event retention",
      "Role-based access control",
      "Webhook & API access",
    ],
  },
  {
    id: "Scale",
    name: "Scale",
    monthlyPrice: 399,
    yearlyPrice: 319,
    seatLimit: 50,
    summary: "Dedicated limits and audit logs for larger organizations.",
    features: [
      "Up to 50 team members",
      "Unlimited retention",
      "SAML SSO & audit logs",
      "Priority support SLA",
    ],
  },
];

interface RawCustomerSeed {
  company: string;
  contactName: string;
  domain: string;
  plan: PlanTier;
  mrr: number;
  status: CustomerStatus;
  joinedDate: string;
  seats: number;
  location: string;
  cardLast4: string;
}

const RAW_CUSTOMERS: RawCustomerSeed[] = [
  { company: "Northstar Logistics", contactName: "Hannah Mercer", domain: "northstarlogistics.io", plan: "Scale", mrr: 1450, status: "Active", joinedDate: "2024-03-14", seats: 34, location: "Chicago, US", cardLast4: "4242" },
  { company: "Cinder Health", contactName: "David Okafor", domain: "cinderhealth.com", plan: "Scale", mrr: 1200, status: "Active", joinedDate: "2024-05-02", seats: 28, location: "Boston, US", cardLast4: "1881" },
  { company: "Kestrel Systems", contactName: "Maya Lin", domain: "kestrelsystems.dev", plan: "Growth", mrr: 490, status: "Active", joinedDate: "2024-06-19", seats: 12, location: "Seattle, US", cardLast4: "9012" },
  { company: "Harborline Freight", contactName: "Tomasz Kowalski", domain: "harborline.co", plan: "Scale", mrr: 1650, status: "Active", joinedDate: "2024-02-08", seats: 41, location: "Rotterdam, NL", cardLast4: "5519" },
  { company: "Meridian Bio", contactName: "Claire Beaumont", domain: "meridianbio.org", plan: "Growth", mrr: 540, status: "Active", joinedDate: "2024-08-27", seats: 14, location: "Zurich, CH", cardLast4: "7740" },
  { company: "Brampton Legal", contactName: "Arthur Pendelton", domain: "bramptonlegal.co.uk", plan: "Growth", mrr: 390, status: "Active", joinedDate: "2024-09-11", seats: 9, location: "London, UK", cardLast4: "3104" },
  { company: "Clearpath Solar", contactName: "Elena Vasquez", domain: "clearpathsolar.com", plan: "Scale", mrr: 1150, status: "Active", joinedDate: "2024-04-22", seats: 25, location: "Austin, US", cardLast4: "6628" },
  { company: "Alder & Pine Co.", contactName: "Jonas Lindqvist", domain: "alderpine.se", plan: "Starter", mrr: 149, status: "Active", joinedDate: "2025-01-09", seats: 4, location: "Stockholm, SE", cardLast4: "2093" },
  { company: "Redwood Telemetry", contactName: "Priya Nair", domain: "redwoodtelemetry.io", plan: "Scale", mrr: 1890, status: "Active", joinedDate: "2024-01-18", seats: 46, location: "San Francisco, US", cardLast4: "8821" },
  { company: "Bayside Robotics", contactName: "Kenji Takahashi", domain: "baysiderobotics.jp", plan: "Growth", mrr: 620, status: "Active", joinedDate: "2024-10-03", seats: 15, location: "Tokyo, JP", cardLast4: "4410" },
  { company: "Ironwood Supply", contactName: "Marcus Vance", domain: "ironwoodsupply.com", plan: "Growth", mrr: 440, status: "Past due", joinedDate: "2024-11-15", seats: 11, location: "Denver, US", cardLast4: "3392" },
  { company: "Loomis Financial", contactName: "Rachel Greenwald", domain: "loomisfinancial.com", plan: "Scale", mrr: 1380, status: "Active", joinedDate: "2024-07-04", seats: 31, location: "New York, US", cardLast4: "1108" },
  { company: "Veridian Cloud", contactName: "Samir Patel", domain: "veridiancloud.io", plan: "Growth", mrr: 510, status: "Active", joinedDate: "2025-02-14", seats: 13, location: "Toronto, CA", cardLast4: "7321" },
  { company: "Fieldwork Media", contactName: "Nora Gallagher", domain: "fieldworkmedia.co", plan: "Starter", mrr: 99, status: "Trialing", joinedDate: "2026-12-02", seats: 3, location: "Dublin, IE", cardLast4: "5044" },
  { company: "Copperleaf Energy", contactName: "Owen Pritchard", domain: "copperleafenergy.com", plan: "Scale", mrr: 1520, status: "Active", joinedDate: "2024-06-01", seats: 36, location: "Calgary, CA", cardLast4: "9812" },
  { company: "Halcyon Security", contactName: "Sofia Rossi", domain: "halcyonsec.io", plan: "Growth", mrr: 580, status: "Active", joinedDate: "2025-03-19", seats: 14, location: "Milan, IT", cardLast4: "6190" },
  { company: "Stratos Aviation", contactName: "Daniel Brooks", domain: "stratosaviation.com", plan: "Scale", mrr: 1740, status: "Active", joinedDate: "2024-03-29", seats: 42, location: "Atlanta, US", cardLast4: "2741" },
  { company: "Waverly Retail", contactName: "Chloe Bennett", domain: "waverlyretail.co.uk", plan: "Starter", mrr: 149, status: "Canceled", joinedDate: "2024-12-05", seats: 4, location: "Manchester, UK", cardLast4: "8430" },
  { company: "Keystone Freight", contactName: "Victor Alvarez", domain: "keystonefreight.com", plan: "Growth", mrr: 470, status: "Active", joinedDate: "2025-04-08", seats: 10, location: "Miami, US", cardLast4: "1955" },
  { company: "Sable Diagnostics", contactName: "Anika Weber", domain: "sablediagnostics.de", plan: "Scale", mrr: 1290, status: "Active", joinedDate: "2024-08-12", seats: 29, location: "Munich, DE", cardLast4: "3876" },
  { company: "Cairn Geospatial", contactName: "Liam McAllister", domain: "cairngeospatial.io", plan: "Growth", mrr: 430, status: "Active", joinedDate: "2025-05-21", seats: 11, location: "Edinburgh, UK", cardLast4: "4612" },
  { company: "Solstice Labs", contactName: "Grace Kim", domain: "solsticelabs.ai", plan: "Starter", mrr: 129, status: "Trialing", joinedDate: "2026-12-06", seats: 5, location: "Seoul, KR", cardLast4: "7091" },
  { company: "Beacon Industrial", contactName: "Robert Chen", domain: "beaconindustrial.com", plan: "Scale", mrr: 1610, status: "Active", joinedDate: "2024-04-10", seats: 38, location: "Detroit, US", cardLast4: "5283" },
  { company: "Monarch Packaging", contactName: "Laura Morales", domain: "monarchpack.com", plan: "Growth", mrr: 390, status: "Active", joinedDate: "2025-06-14", seats: 9, location: "Madrid, ES", cardLast4: "9347" },
  { company: "Driftwood Data", contactName: "Ethan Wright", domain: "driftwooddata.io", plan: "Starter", mrr: 99, status: "Active", joinedDate: "2025-07-30", seats: 3, location: "Portland, US", cardLast4: "2150" },
  { company: "Quarry Materials", contactName: "Henrik Solberg", domain: "quarrymaterials.no", plan: "Growth", mrr: 520, status: "Past due", joinedDate: "2025-01-25", seats: 12, location: "Oslo, NO", cardLast4: "6409" },
  { company: "Pinehurst Capital", contactName: "Victoria Shaw", domain: "pinehurstcap.com", plan: "Scale", mrr: 1950, status: "Active", joinedDate: "2024-02-20", seats: 48, location: "New York, US", cardLast4: "1527" },
  { company: "Trellis Commerce", contactName: "Noah Friedman", domain: "trelliscommerce.co", plan: "Growth", mrr: 460, status: "Active", joinedDate: "2025-08-18", seats: 11, location: "San Diego, US", cardLast4: "8064" },
  { company: "Aurelia Pharma", contactName: "Camille Laurent", domain: "aureliapharma.fr", plan: "Scale", mrr: 1420, status: "Active", joinedDate: "2024-09-28", seats: 33, location: "Paris, FR", cardLast4: "3719" },
  { company: "Oakhaven Insurance", contactName: "Gregory Adams", domain: "oakhavenins.com", plan: "Growth", mrr: 550, status: "Active", joinedDate: "2025-03-04", seats: 14, location: "Hartford, US", cardLast4: "4982" },
  { company: "Vespera Networks", contactName: "Rohan Deshmukh", domain: "vesperanet.io", plan: "Growth", mrr: 490, status: "Active", joinedDate: "2025-09-10", seats: 12, location: "Bengaluru, IN", cardLast4: "7633" },
  { company: "Cobalt Manufacturing", contactName: "Petra Novak", domain: "cobaltmfg.cz", plan: "Starter", mrr: 149, status: "Canceled", joinedDate: "2025-02-02", seats: 5, location: "Prague, CZ", cardLast4: "2890" },
  { company: "Silverline Transit", contactName: "Benjamin Scott", domain: "silverlinetransit.com", plan: "Scale", mrr: 1340, status: "Active", joinedDate: "2024-10-19", seats: 30, location: "Vancouver, CA", cardLast4: "5512" },
  { company: "Kova Design Group", contactName: "Freja Holm", domain: "kovadesign.dk", plan: "Starter", mrr: 99, status: "Active", joinedDate: "2025-11-01", seats: 4, location: "Copenhagen, DK", cardLast4: "9128" },
  { company: "Ridgeway Agronomy", contactName: "Caleb Henderson", domain: "ridgewayag.com", plan: "Growth", mrr: 410, status: "Active", joinedDate: "2025-10-12", seats: 10, location: "Des Moines, US", cardLast4: "6075" },
  { company: "Helios Semiconductors", contactName: "Mei-Ling Wu", domain: "heliossemi.tw", plan: "Scale", mrr: 1820, status: "Active", joinedDate: "2024-05-16", seats: 44, location: "Taipei, TW", cardLast4: "4381" },
  { company: "Boreal Forestry", contactName: "Lucas Tremblay", domain: "borealforestry.ca", plan: "Starter", mrr: 129, status: "Trialing", joinedDate: "2026-12-09", seats: 4, location: "Montreal, CA", cardLast4: "1744" },
  { company: "Mercator Trade", contactName: "Isabelle Dijk", domain: "mercatortrade.nl", plan: "Growth", mrr: 530, status: "Active", joinedDate: "2025-12-03", seats: 13, location: "Amsterdam, NL", cardLast4: "8295" },
];

function buildPayments(seed: RawCustomerSeed, index: number): PaymentRecord[] {
  const baseId = 1000 + index * 10;
  if (seed.status === "Trialing") {
    return [
      {
        id: `pay_${baseId + 1}`,
        date: seed.joinedDate,
        amount: 0,
        status: "Paid",
        method: `Visa •••• ${seed.cardLast4}`,
      },
    ];
  }

  const dates = ["2026-12-01", "2026-11-01", "2026-10-01", "2026-09-01"];
  return dates.map((date, idx) => {
    let status: PaymentRecord["status"] = "Paid";
    if (seed.status === "Past due" && idx === 0) status = "Failed";
    if (seed.status === "Canceled" && idx === 0) status = "Refunded";
    return {
      id: `pay_${baseId + idx + 1}`,
      date,
      amount: seed.mrr,
      status,
      method: `Visa •••• ${seed.cardLast4}`,
    };
  });
}

export const SEED_CUSTOMERS: Customer[] = RAW_CUSTOMERS.map((raw, index) => {
  const firstName = raw.contactName.split(" ")[0].toLowerCase();
  return {
    id: `cus_${String(index + 1).padStart(3, "0")}`,
    company: raw.company,
    contactName: raw.contactName,
    email: `${firstName}@${raw.domain}`,
    plan: raw.plan,
    mrr: raw.status === "Canceled" ? 0 : raw.mrr,
    status: raw.status,
    joinedDate: raw.joinedDate,
    seats: raw.seats,
    location: raw.location,
    payments: buildPayments(raw, index),
  };
});

export const INITIAL_TEAM: TeamMember[] = [
  {
    id: "tm_01",
    name: "Sarah Jenkins",
    email: "sarah@owndash.io",
    role: "admin",
    lastActive: "Just now",
  },
  {
    id: "tm_02",
    name: "Daniel Osei",
    email: "daniel@owndash.io",
    role: "admin",
    lastActive: "18m ago",
  },
  {
    id: "tm_03",
    name: "Keiko Sato",
    email: "keiko@owndash.io",
    role: "member",
    lastActive: "2h ago",
  },
  {
    id: "tm_04",
    name: "Matteo Conti",
    email: "matteo@owndash.io",
    role: "member",
    lastActive: "5h ago",
  },
  {
    id: "tm_05",
    name: "Rachel Alvarez",
    email: "rachel@owndash.io",
    role: "member",
    lastActive: "Yesterday",
  },
  {
    id: "tm_06",
    name: "Owen Gallagher",
    email: "owen@owndash.io",
    role: "member",
    lastActive: "Dec 12, 2026",
  },
];

export const INITIAL_SUBSCRIPTION: SubscriptionState = {
  plan: "Growth",
  cycle: "monthly",
  nextBillingDate: "Jan 15, 2027",
  seatLimit: 15,
};

export const INITIAL_INVOICES: Invoice[] = [
  {
    id: "INV-2026-012",
    date: "Dec 15, 2026",
    description: "Growth Plan — Monthly",
    amount: 149,
    status: "Paid",
  },
  {
    id: "INV-2026-011",
    date: "Nov 15, 2026",
    description: "Growth Plan — Monthly",
    amount: 149,
    status: "Paid",
  },
  {
    id: "INV-2026-010",
    date: "Oct 15, 2026",
    description: "Growth Plan — Monthly",
    amount: 149,
    status: "Paid",
  },
  {
    id: "INV-2026-009",
    date: "Sep 15, 2026",
    description: "Starter Plan — Monthly",
    amount: 49,
    status: "Paid",
  },
  {
    id: "INV-2026-008",
    date: "Aug 15, 2026",
    description: "Starter Plan — Monthly",
    amount: 49,
    status: "Paid",
  },
];

export const ANALYTICS_BY_RANGE: Record<DateRange, AnalyticsRangeData> = {
  "7d": {
    kpis: [
      {
        label: "Monthly Revenue (MRR)",
        value: "$29,614",
        delta: "+2.4%",
        subtext: "vs $28,920 prior 7d",
        trend: "up",
        positiveIsGood: true,
        sparkline: [28940, 29080, 29120, 29290, 29380, 29490, 29614],
      },
      {
        label: "Annual Run Rate (ARR)",
        value: "$355,368",
        delta: "+2.4%",
        subtext: "+$8,328 net new ARR",
        trend: "up",
        positiveIsGood: true,
        sparkline: [347280, 348960, 349440, 351480, 352560, 353880, 355368],
      },
      {
        label: "Active Customers",
        value: "31",
        delta: "+3.3%",
        subtext: "3 trialing · 2 past due",
        trend: "up",
        positiveIsGood: true,
        sparkline: [29, 29, 30, 30, 30, 31, 31],
      },
      {
        label: "Net Revenue Retention",
        value: "108.4%",
        delta: "+0.6%",
        subtext: "Gross retention 98.6%",
        trend: "up",
        positiveIsGood: true,
        sparkline: [107.6, 107.8, 107.9, 108.0, 108.1, 108.3, 108.4],
      },
    ],
    secondaryMetrics: [
      { label: "ARPA", value: "$955", detail: "Avg. revenue / account", delta: "+0.8%", isGood: true },
      { label: "Logo Churn", value: "1.4%", detail: "1 canceled in period", delta: "-0.2%", isGood: true },
      { label: "Trial Conversion", value: "36.4%", detail: "4 of 11 trials converted", delta: "+1.9%", isGood: true },
      { label: "Past-Due Balance", value: "$960", detail: "2 accounts overdue", delta: "3.2% MRR", isGood: false },
    ],
    netMrrDelta: "+$694",
    revenueSeries: [
      { label: "Dec 9", revenue: 28940, previousRevenue: 28410 },
      { label: "Dec 10", revenue: 29080, previousRevenue: 28520 },
      { label: "Dec 11", revenue: 29120, previousRevenue: 28600 },
      { label: "Dec 12", revenue: 29290, previousRevenue: 28690 },
      { label: "Dec 13", revenue: 29380, previousRevenue: 28760 },
      { label: "Dec 14", revenue: 29490, previousRevenue: 28840 },
      { label: "Dec 15", revenue: 29614, previousRevenue: 28920 },
    ],
    mrrMovement: [
      { category: "New", amount: 540 },
      { category: "Expansion", amount: 380 },
      { category: "Contraction", amount: -77 },
      { category: "Churned", amount: -149 },
    ],
    planBreakdown: [
      { plan: "Scale", revenue: 20420, customers: 13, share: 69 },
      { plan: "Growth", revenue: 8420, customers: 17, share: 28 },
      { plan: "Starter", revenue: 774, customers: 8, share: 3 },
    ],
    recentEvents: [
      { id: "ev_1", company: "Northstar Logistics", event: "Seat expansion (+6 seats)", plan: "Scale", amount: 240, date: "Dec 15", type: "positive" },
      { id: "ev_2", company: "Mercator Trade", event: "New subscription", plan: "Growth", amount: 530, date: "Dec 13", type: "positive" },
      { id: "ev_3", company: "Ironwood Supply", event: "Payment failed", plan: "Growth", amount: -440, date: "Dec 12", type: "negative" },
      { id: "ev_4", company: "Boreal Forestry", event: "Trial started", plan: "Starter", amount: 0, date: "Dec 10", type: "neutral" },
      { id: "ev_5", company: "Redwood Telemetry", event: "Plan renewal", plan: "Scale", amount: 1890, date: "Dec 9", type: "positive" },
    ],
  },
  "30d": {
    kpis: [
      {
        label: "Monthly Revenue (MRR)",
        value: "$29,614",
        delta: "+8.1%",
        subtext: "vs $27,380 prior 30d",
        trend: "up",
        positiveIsGood: true,
        sparkline: [27380, 27740, 28110, 28560, 28920, 29260, 29614],
      },
      {
        label: "Annual Run Rate (ARR)",
        value: "$355,368",
        delta: "+8.1%",
        subtext: "+$26,808 net new ARR",
        trend: "up",
        positiveIsGood: true,
        sparkline: [328560, 332880, 337320, 342720, 347040, 351120, 355368],
      },
      {
        label: "Active Customers",
        value: "31",
        delta: "+6.9%",
        subtext: "3 trialing · 2 past due",
        trend: "up",
        positiveIsGood: true,
        sparkline: [28, 28, 29, 29, 30, 30, 31],
      },
      {
        label: "Net Revenue Retention",
        value: "109.2%",
        delta: "+1.4%",
        subtext: "Gross retention 98.2%",
        trend: "up",
        positiveIsGood: true,
        sparkline: [107.4, 107.8, 108.1, 108.5, 108.7, 109.0, 109.2],
      },
    ],
    secondaryMetrics: [
      { label: "ARPA", value: "$955", detail: "Avg. revenue / account", delta: "+1.2%", isGood: true },
      { label: "Logo Churn", value: "1.8%", detail: "2 canceled in period", delta: "-0.4%", isGood: true },
      { label: "Trial Conversion", value: "34.6%", detail: "9 of 26 trials converted", delta: "+2.8%", isGood: true },
      { label: "Past-Due Balance", value: "$960", detail: "2 accounts overdue", delta: "3.2% MRR", isGood: false },
    ],
    netMrrDelta: "+$2,234",
    revenueSeries: [
      { label: "Nov 16", revenue: 27380, previousRevenue: 25620 },
      { label: "Nov 21", revenue: 27740, previousRevenue: 25910 },
      { label: "Nov 26", revenue: 28110, previousRevenue: 26240 },
      { label: "Dec 1", revenue: 28560, previousRevenue: 26580 },
      { label: "Dec 6", revenue: 28920, previousRevenue: 26890 },
      { label: "Dec 11", revenue: 29260, previousRevenue: 27140 },
      { label: "Dec 15", revenue: 29614, previousRevenue: 27380 },
    ],
    mrrMovement: [
      { category: "New", amount: 1840 },
      { category: "Expansion", amount: 1120 },
      { category: "Contraction", amount: -280 },
      { category: "Churned", amount: -446 },
    ],
    planBreakdown: [
      { plan: "Scale", revenue: 20420, customers: 13, share: 69 },
      { plan: "Growth", revenue: 8420, customers: 17, share: 28 },
      { plan: "Starter", revenue: 774, customers: 8, share: 3 },
    ],
    recentEvents: [
      { id: "ev_1", company: "Northstar Logistics", event: "Seat expansion (+6 seats)", plan: "Scale", amount: 240, date: "Dec 15", type: "positive" },
      { id: "ev_2", company: "Mercator Trade", event: "New subscription", plan: "Growth", amount: 530, date: "Dec 13", type: "positive" },
      { id: "ev_3", company: "Ironwood Supply", event: "Payment failed", plan: "Growth", amount: -440, date: "Dec 12", type: "negative" },
      { id: "ev_4", company: "Cobalt Manufacturing", event: "Subscription canceled", plan: "Starter", amount: -149, date: "Dec 4", type: "negative" },
      { id: "ev_5", company: "Pinehurst Capital", event: "Annual plan upgrade", plan: "Scale", amount: 1950, date: "Nov 28", type: "positive" },
    ],
  },
  "90d": {
    kpis: [
      {
        label: "Monthly Revenue (MRR)",
        value: "$29,614",
        delta: "+21.6%",
        subtext: "vs $24,350 prior 90d",
        trend: "up",
        positiveIsGood: true,
        sparkline: [24350, 25120, 25940, 26890, 27680, 28640, 29614],
      },
      {
        label: "Annual Run Rate (ARR)",
        value: "$355,368",
        delta: "+21.6%",
        subtext: "+$63,168 net new ARR",
        trend: "up",
        positiveIsGood: true,
        sparkline: [292200, 301440, 311280, 322680, 332160, 343680, 355368],
      },
      {
        label: "Active Customers",
        value: "31",
        delta: "+19.2%",
        subtext: "+5 net new accounts",
        trend: "up",
        positiveIsGood: true,
        sparkline: [26, 27, 27, 28, 29, 30, 31],
      },
      {
        label: "Net Revenue Retention",
        value: "112.5%",
        delta: "+3.1%",
        subtext: "Gross retention 97.9%",
        trend: "up",
        positiveIsGood: true,
        sparkline: [109.1, 109.6, 110.2, 110.8, 111.4, 112.0, 112.5],
      },
    ],
    secondaryMetrics: [
      { label: "ARPA", value: "$955", detail: "Avg. revenue / account", delta: "+4.6%", isGood: true },
      { label: "Logo Churn", value: "2.1%", detail: "3 canceled in quarter", delta: "-0.7%", isGood: true },
      { label: "Trial Conversion", value: "32.9%", detail: "24 of 73 trials converted", delta: "+4.1%", isGood: true },
      { label: "Past-Due Balance", value: "$960", detail: "2 accounts overdue", delta: "3.2% MRR", isGood: false },
    ],
    netMrrDelta: "+$5,264",
    revenueSeries: [
      { label: "Sep 18", revenue: 24350, previousRevenue: 20980 },
      { label: "Oct 1", revenue: 25120, previousRevenue: 21540 },
      { label: "Oct 15", revenue: 25940, previousRevenue: 22120 },
      { label: "Nov 1", revenue: 26890, previousRevenue: 22690 },
      { label: "Nov 15", revenue: 27680, previousRevenue: 23280 },
      { label: "Dec 1", revenue: 28640, previousRevenue: 23820 },
      { label: "Dec 15", revenue: 29614, previousRevenue: 24350 },
    ],
    mrrMovement: [
      { category: "New", amount: 4620 },
      { category: "Expansion", amount: 2480 },
      { category: "Contraction", amount: -690 },
      { category: "Churned", amount: -1146 },
    ],
    planBreakdown: [
      { plan: "Scale", revenue: 19840, customers: 13, share: 67 },
      { plan: "Growth", revenue: 8960, customers: 17, share: 30 },
      { plan: "Starter", revenue: 814, customers: 8, share: 3 },
    ],
    recentEvents: [
      { id: "ev_1", company: "Northstar Logistics", event: "Seat expansion (+6 seats)", plan: "Scale", amount: 240, date: "Dec 15", type: "positive" },
      { id: "ev_2", company: "Mercator Trade", event: "New subscription", plan: "Growth", amount: 530, date: "Dec 13", type: "positive" },
      { id: "ev_3", company: "Helios Semiconductors", event: "Upgraded Growth → Scale", plan: "Scale", amount: 1820, date: "Nov 14", type: "positive" },
      { id: "ev_4", company: "Waverly Retail", event: "Subscription canceled", plan: "Starter", amount: -149, date: "Oct 29", type: "negative" },
      { id: "ev_5", company: "Harborline Freight", event: "Seat expansion (+10 seats)", plan: "Scale", amount: 400, date: "Oct 11", type: "positive" },
    ],
  },
};

export function createInitialDemoState(): DemoState {
  return {
    isAuthenticated: false,
    role: "admin",
    customers: SEED_CUSTOMERS.map((c) => ({ ...c, payments: [...c.payments] })),
    team: INITIAL_TEAM.map((m) => ({ ...m })),
    subscription: { ...INITIAL_SUBSCRIPTION },
    invoices: INITIAL_INVOICES.map((inv) => ({ ...inv })),
  };
}
