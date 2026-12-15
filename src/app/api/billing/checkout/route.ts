import { NextResponse } from "next/server";
import { PLANS } from "@/data/seed";
import type { BillingCycle, PlanTier } from "@/types";

interface CheckoutRequestBody {
  plan?: PlanTier;
  cycle?: BillingCycle;
}

export async function POST(request: Request) {
  let body: CheckoutRequestBody;
  try {
    body = (await request.json()) as CheckoutRequestBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload" }, { status: 400 });
  }

  const planDef = PLANS.find((p) => p.id === body.plan);
  const cycle: BillingCycle = body.cycle === "yearly" ? "yearly" : "monthly";

  if (!planDef) {
    return NextResponse.json({ error: "Invalid plan selection" }, { status: 400 });
  }

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeSecretKey) {
    return NextResponse.json({
      mode: "demo",
      plan: planDef.id,
      cycle,
      amount: cycle === "yearly" ? planDef.yearlyPrice * 12 : planDef.monthlyPrice,
    });
  }

  const origin =
    process.env.NEXT_PUBLIC_APP_URL ??
    request.headers.get("origin") ??
    "http://localhost:3000";

  const unitAmountCents =
    (cycle === "yearly" ? planDef.yearlyPrice * 12 : planDef.monthlyPrice) * 100;

  const params = new URLSearchParams({
    mode: "subscription",
    success_url: `${origin}/billing?checkout=success`,
    cancel_url: `${origin}/billing?checkout=canceled`,
    "line_items[0][quantity]": "1",
    "line_items[0][price_data][currency]": "usd",
    "line_items[0][price_data][unit_amount]": String(unitAmountCents),
    "line_items[0][price_data][recurring][interval]":
      cycle === "yearly" ? "year" : "month",
    "line_items[0][price_data][product_data][name]": `OwnDash ${planDef.name} Plan`,
  });

  const stripeResponse = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${stripeSecretKey}`,
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: params.toString(),
  });

  if (!stripeResponse.ok) {
    const errorPayload = await stripeResponse.text();
    return NextResponse.json(
      { error: "Stripe checkout session failed", details: errorPayload },
      { status: 502 }
    );
  }

  const session = (await stripeResponse.json()) as { id: string; url: string };

  return NextResponse.json({
    mode: "stripe",
    sessionId: session.id,
    url: session.url,
  });
}
