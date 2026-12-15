import { NextResponse } from "next/server";
import { INITIAL_TEAM } from "@/data/seed";

export async function GET() {
  return NextResponse.json({
    data: INITIAL_TEAM,
    total: INITIAL_TEAM.length,
  });
}
