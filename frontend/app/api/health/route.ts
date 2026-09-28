import { NextResponse } from "next/server";

export async function GET() {
  const backendBase = process.env.BACKEND_URL || process.env.NEXT_PUBLIC_API_URL;
  if (backendBase) {
    try {
      const res = await fetch(`${backendBase.replace(/\/$/, "")}/health`);
      if (res.ok) return NextResponse.json(await res.json());
    } catch {
      // Use the visibly marked sample response when the backend is unavailable.
    }
  }

  return NextResponse.json(
    { status: "healthy", demo_mode: true },
    { headers: { "x-ferretops-data-mode": "demo", "cache-control": "no-store" } },
  );
}
