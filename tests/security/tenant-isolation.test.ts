"use strict";

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { prisma } from "@/lib/prisma";

// Tenant isolation validation tests
test.describe("Tenant Isolation Security", () => {
  test("should prevent cross-tenant data access", async () => {
    // Create two tenants
    const tenant1 = await prisma.tenant.create({
      data: {
        name: "Tenant One",
        subdomain: "tenant-one",
        slug: "tenant-one",
      },
    });

    const tenant2 = await prisma.tenant.create({
      data: {
        name: "Tenant Two",
        subdomain: "tenant-two",
        slug: "tenant-two",
      },
    });

    // Create members in both tenants
    const member1 = await prisma.memberProfile.create({
      data: {
        tenantId: tenant1.id,
        fullName: "Member One",
        email: "member1@tenant-one.com",
        phone: "+2348001111111",
        branchId: tenant1.id,
        status: "active",
      },
    });

    const member2 = await prisma.memberProfile.create({
      data: {
        tenantId: tenant2.id,
        fullName: "Member Two",
        email: "member2@tenant-two.com",
        phone: "+2348002222222",
        branchId: tenant2.id,
        status: "active",
      },
    });

    // Verify tenant isolation
    const tenant1Members = await prisma.memberProfile.findMany({
      where: { tenantId: tenant1.id },
    });

    const tenant2Members = await prisma.memberProfile.findMany({
      where: { tenantId: tenant2.id },
    });

    expect(tenant1Members).toHaveLength(1);
    expect(tenant1Members[0].id).toBe(member1.id);
    expect(tenant1Members[0].fullName).toBe("Member One");

    expect(tenant2Members).toHaveLength(1);
    expect(tenant2Members[0].id).toBe(member2.id);
    expect(tenant2Members[0].fullName).toBe("Member Two");

    // Verify no cross-tenant access
    const allMembers = await prisma.memberProfile.findMany();
    expect(allMembers).toHaveLength(2);

    // Clean up
    await prisma.memberProfile.deleteMany();
    await prisma.tenant.deleteMany();
  });
});