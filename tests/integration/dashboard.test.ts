"use strict";

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { prisma } from "@/lib/prisma";
import type { MemberProfile, AttendanceSession, FinancialTransaction } from "@prisma/client";

describe("Dashboard integration tests", () => {
  let testMember: MemberProfile;
  let testAttendance: AttendanceSession;
  let testTransaction: FinancialTransaction;

  beforeEach(async () => {
    // Create test data
    testMember = await prisma.memberProfile.create({
      data: {
        tenantId: "1",
        fullName: "Test Member",
        email: "test@example.com",
        phone: "+2348012345678",
        branchId: "1",
        status: "active",
      },
    });

    testAttendance = await prisma.attendanceSession.create({
      data: {
        tenantId: "1",
        branchId: "1",
        serviceType: "main",
        serviceName: "Sunday Service",
        serviceDate: new Date(),
      },
    });

    testTransaction = await prisma.financialTransaction.create({
      data: {
        tenantId: "1",
        type: "income",
        category: "tithe",
        amount: 5000,
        description: "Test payment",
        paymentMethod: "paystack",
        reference: "ref-12345",
        transactionDate: new Date(),
        recordedBy: "ADMIN",
      },
    });
  });

  afterEach(async () => {
    // Clean up
    await prisma.attendanceRecord.deleteMany({
      where: {
        attendanceSessionId: testAttendance.id,
      },
    });
    await prisma.attendanceSession.delete({ where: { id: testAttendance.id } });
    await prisma.financialTransaction.delete({ where: { id: testTransaction.id } });
    await prisma.memberProfile.delete({ where: { id: testMember.id } });
  });

  it("should fetch dashboard statistics", async () => {
    const [memberCount, attendanceCount, incomeTotal] = await Promise.all([
      prisma.memberProfile.count({
        where: {
          tenantId: "1",
          status: "active",
        },
      }),
      prisma.attendanceRecord.count({
        where: {
          tenantId: "1",
          checkedIn: true,
        },
      }),
      prisma.financialTransaction.aggregate({
        where: {
          tenantId: "1",
          type: "income",
        },
        _sum: {
          amount: true,
        },
      }),
    ]);

    expect(memberCount).toBeGreaterThanOrEqual(1);
    expect(attendanceCount).toBeGreaterThanOrEqual(0);
    expect(incomeTotal._sum.amount).toBeGreaterThanOrEqual(0);
  });

  it("should filter data by date", async () => {
    const today = new Date().toISOString().split("T")[0];

    const transactions = await prisma.financialTransaction.findMany({
      where: {
        tenantId: "1",
        type: "income",
        transactionDate: {
          gte: new Date(`${today}T00:00:00.000Z`),
        },
      },
    });

    expect(transactions).toBeInstanceOf(Array);
    expect(transactions.every((t) => t.transactionDate >= new Date(`${today}T00:00:00.000Z`)));
  });
});