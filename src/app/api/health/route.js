import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

// Lightweight liveness probe for container hosts (Railway, Docker, k8s).
// Keep it dependency-free so it stays cheap and cannot fail on provider state.
export async function GET() {
  return NextResponse.json({
    status: "ok",
    uptime: Math.round(process.uptime()),
  });
}
