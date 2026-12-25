import type { NextRequest } from "next/server";
import { processWebhook } from "@/lib/payments";
import { getTenantId } from "@/lib/tenant";

export async function POST(request: NextRequest) {
  const provider = request.headers.get("x-provider") || "paystack";
  const tenantId = getTenantId();
  if (!tenantId) {
    return Response.json(
      { error: "Tenant not found" },
      { status: 400 }
    );
  }

  const body = await request.json();
  const result = await processWebhook(tenantId, provider, body);

  if (!result.processed) {
    return Response.json(
      { error: result.error || "Webhook processing failed" },
      { status: 500 }
    );
  }

  return Response.json({ success: true });
}
