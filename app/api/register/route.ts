import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.formData();
    const licenseId = body.get("licenseId");
    const tenantId = body.get("tenantId");
    const name = body.get("name");
    const subdomain = body.get("subdomain");
    const email = body.get("email");
    const password = body.get("password");
    const confirmPassword = body.get("confirmPassword");

    if (!licenseId || !tenantId || !name || !subdomain || !email || !password) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
        );
    }

    if (password !== confirmPassword) {
      return NextResponse.json(
        { error: "Passwords do not match" },
        { status: 400 }
      );
    }

    // Check subdomain availability
    const existingTenant = await prisma.tenant.findUnique({
      where: { subdomain: subdomain as string },
    });
    if (existingTenant) {
      return NextResponse.json(
        { error: "Subdomain already taken" },
        { status: 400 }
      );
    }

    // Activate license
    const license = await prisma.license.findUnique({
      where: { id: licenseId as string },
    });

    if (!license || license.status !== "ISSUED") {
      return NextResponse.json(
        { error: "Invalid license" },
        { status: 400 }
      );
    }

    // Activate license and create tenant
    const activatedLicense = await prisma.license.update({
      where: { id: licenseId as string },
      data: {
        status: "ACTIVATED",
        activatedAt: new Date(),
        activatedBy: "API",
      },
    });

    const tenant = await prisma.tenant.update({
      where: { id: tenantId as string },
      data: {
        name: name as string,
        subdomain: subdomain as string,
        status: "ACTIVE",
        licenseId: licenseId as string,
        subscription: {
          update: {
            status: "ACTIVE",
            endDate: new Date(Date.now() + Number(license.validityDays) * 24 * 60 * 60 * 1000),
          },
        },
      },
    });

    // Create church admin user
    const hashedPassword = await hashPassword(password as string);
    await prisma.platformUser.create({
      data: {
        email: email as string,
        passwordHash: hashedPassword,
        name: name as string,
        role: "CHURCH_ADMIN",
        tenantId: tenant.id,
        status: "ACTIVE",
      },
    });

    // Create audit log
    await prisma.auditLog.create({
      data: {
        action: "CREATE",
        entityType: "TENANT",
        entityId: tenant.id,
        userId: "SYSTEM",
        changes: {
          name,
          subdomain,
          licenseId,
        },
      },
    });

    return NextResponse.json({
      success: true,
      tenantId: tenant.id,
      subdomain: tenant.subdomain,
      message: "Church registered successfully! Redirecting to your dashboard...",
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Registration failed" },
      { status: 500 }
    );
  }
}