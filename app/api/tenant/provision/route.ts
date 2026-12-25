import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const licenseKey = searchParams.get("license");

  if (!licenseKey) {
    return NextResponse.json(
      { error: "License key is required" },
      { status: 400 }
    );
  }

  const license = await prisma.license.findUnique({
    where: { key: licenseKey },
    include: { church: true },
  });

  if (!license || license.status !== "ISSUED") {
    return NextResponse.json(
      { error: "Invalid license key" },
      { status: 400 }
    );
  }

  // Check if license already activated
  if (license.status === "ACTIVATED") {
    return NextResponse.json(
      { error: "License already activated" },
      { status: 400 }
    );
  }

  // Generate tenant subdomain
  const baseSlug = license.church?.name?.toLowerCase().replace(/[^a-z0-9]/g, "-") || "church";
  let subdomain = baseSlug;
  let counter = 1;

  while (await prisma.tenant.findUnique({ where: { subdomain: subdomain } })) {
    subdomain = `${baseSlug}-${counter}`;
    counter++;
  }

  // Activate license and create tenant
  const tenant = await prisma.tenant.create({
    data: {
      name: license.church?.name || "Untitled Church",
      subdomain,
      slug: baseSlug,
      licenseId: license.id,
      planType: license.planType,
      status: "ACTIVE",
      branches: {
        create: {
          name: "Headquarters",
          code: "HQ",
          isHeadquarters: true,
        },
      },
      users: {
        create: {
          email: "admin@" + subdomain + ".com",
          name: "Church Admin",
          role: "CHURCH_OWNER",
          passwordHash: "$2a$12$exampleHash", // Will be set in onboarding
        },
      },
      churchSettings: {
        create: {
          currency: "NGN",
          timezone: "Africa/Lagos",
        },
      },
    },
  });

  // Update license status
  await prisma.license.update({
    where: { id: license.id },
    data: {
      status: "ACTIVATED",
      activatedAt: new Date(),
      activatedBy: "API",
    },
  });

  // Create subscription
  await prisma.subscription.create({
    data: {
      tenantId: tenant.id,
      planId: license.planId,
      status: "ACTIVE",
      startDate: new Date(),
      endDate: new Date(Date.now() + Number(license.validityDays) * 24 * 60 * 60 * 1000),
    },
  });

  // Create audit log
  await prisma.auditLog.create({
    data: {
      action: "PROVISION_TENANT",
      entityType: "TENANT",
      entityId: tenant.id,
      userId: "SYSTEM",
      changes: { subdomain, licenseKey },
    },
  });

  return NextResponse.json({
    success: true,
    tenantId: tenant.id,
    subdomain,
    licenseKey,
    redirect: `/app/${subdomain}/setup`,
  });
}