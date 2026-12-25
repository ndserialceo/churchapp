import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { v4 as uuidv4 } from "uuid";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      churchName,
      planType,
      validityDays,
      maxBranches,
      maxUsers,
      maxMembers,
    } = body;

    if (!churchName) {
      return NextResponse.json(
        { error: "Church name is required" },
        { status: 400 }
      );
    }

    // Generate a secure license key
    const licenseKey = `CHMS-${uuidv4().toString().replace(/-/g, "").substring(0, 16).toUpperCase()}`;

    // Create the license record
    const license = await prisma.license.create({
      data: {
        key: licenseKey,
        status: "GENERATED",
        validityDays,
        maxBranches: parseInt(maxBranches, 10),
        maxUsers: parseInt(maxUsers, 10),
        maxMembers: parseInt(maxMembers, 10),
        planType: planType as any,
        createdBy: "SUPER_ADMIN", // This would come from auth in production
        licenseEvents: {
          create: {
            eventType: "generation",
            description: `License generated for ${churchName}`,
            metadata: { churchName, planType, validityDays },
          },
        },
      },
    });

    // Create subscription plan
    const plan = await prisma.subscriptionPlan.create({
      data: {
        name: churchName,
        planType: planType as any,
        priceMonthly: getPlanPrice(planType),
        priceAnnual: getPlanPrice(planType) * 10, // Annual discount
        maxBranches: parseInt(maxBranches, 10),
        maxUsers: parseInt(maxUsers, 10),
        maxMembers: parseInt(maxMembers, 10),
        isActive: true,
        sortOrder: getSortOrder(planType),
      },
    });

    // Create subscription
    const subscription = await prisma.subscription.create({
      data: {
        tenantId: "", // Will be set during provisioning
        planId: plan.id,
        status: "ACTIVE",
        startDate: new Date(),
        endDate: addDays(validityDays),
      },
    });

    // Create tenant
    const tenant = await prisma.tenant.create({
      data: {
        name: churchName,
        subdomain: "", // Will be set during onboarding
        slug: churchName.toLowerCase().replace(/[^a-z0-9]/g, "-"),
        planType: planType as any,
        licenseId: license.id,
        status: "ACTIVE",
      },
    });

    // Link license to tenant
    await prisma.license.update({
      where: { id: license.id },
      data: { church: { connect: { id: tenant.id } } },
    });

    // Create platform user for the church admin (optional, can be set up later)
    await prisma.platformUser.create({
      data: {
        email: "", // Will be set during onboarding
        name: "", // Will be set during onboarding
        role: "CHURCH_ADMIN",
        tenantId: tenant.id,
      },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        action: "CREATE",
        entityType: "LICENSE",
        entityId: license.id,
        userId: "SUPER_ADMIN",
        changes: {
          churchName,
          planType,
          validityDays,
          maxBranches,
          maxUsers,
          maxMembers,
        },
      },
    });

    return NextResponse.json({
      success: true,
      licenseKey: license.key,
      tenantId: tenant.id,
    });
  } catch (error) {
    console.error("Generate license error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function getPlanPrice(planType: string): number {
  const prices: Record<string, number> = {
    STARTER: 5000, // NGN 5,000 monthly
    GROWTH: 15000, // NGN 15,000 monthly
    ENTERPRISE: 35000, // NGN 35,000 monthly
  };
  return prices[planType] || 5000;
}

function getSortOrder(planType: string): number {
  const orders: Record<string, number> = {
    STARTER: 1,
    GROWTH: 2,
    ENTERPRISE: 3,
  };
  return orders[planType] || 1;
}

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}