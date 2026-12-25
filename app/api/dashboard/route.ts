import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getTenantId } from "@/lib/tenant";

export async function GET(request: NextRequest) {
  const tenantId = getTenantId();
  if (!tenantId) {
    return NextResponse.json({ error: "Tenant not found" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const date = searchParams.get("date") || new Date().toISOString().split('T')[0];

  const [members, attendanceCount, income] = await Promise.all([
    prisma.memberProfile.count({ where: { tenantId, status: "active" } }),
    prisma.attendanceRecord.count({
      where: {
        tenantId,
        attendanceSession: { serviceDate: { gte: `${date}T00:00:00.000Z`, lt: `${date}T23:59:59.999Z` } },
      },
    }),
    prisma.financialTransaction.findMany({
      where: {
        tenantId,
        type: "income",
        transactionDate: { gte: `${date}T00:00:00.000Z`, lt: `${date}T23:59:59.999Z` },
      },
      select: { amount: true },
    }),
  ]);

  const totalIncome = income.reduce((sum, t) => sum + Number(t.amount), 0);

  return NextResponse.json({
    members,
    attendanceToday: attendanceCount,
    incomeToday: totalIncome,
    date,
  });
}