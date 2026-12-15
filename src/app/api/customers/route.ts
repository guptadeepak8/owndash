import { NextResponse } from "next/server";
import { SEED_CUSTOMERS } from "@/data/seed";

export async function GET() {
  return NextResponse.json({
    data: SEED_CUSTOMERS,
    total: SEED_CUSTOMERS.length,
  });
}
