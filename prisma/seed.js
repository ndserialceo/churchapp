/* eslint-disable no-console */
/**
 * Seed script — run AFTER `npx prisma generate` (and a live DATABASE_URL).
 * Usage: npm run db:seed   (or: node prisma/seed.js)
 *
 * Idempotent: safe to run multiple times.
 *
 * What it creates:
 *  - The initial Super Admin (email/password from env or dev defaults)
 *  - Subscription plans (STARTER / GROWTH / ENTERPRISE)
 *  - Optional demo tenant (gracechapel) with admin, members, departments,
 *    attendance and a sample transaction when SEED_DEMO_DATA=true
 */

const { PrismaClient } = require("@prisma/client");
const bcrypt = require("bcryptjs");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // ── Super Admin ──────────────────────────────────────────────
  const superAdminEmail =
    process.env.SEED_ADMIN_EMAIL || "superadmin@yourchurchapp.com";
  const superAdminPassword =
    process.env.SEED_ADMIN_PASSWORD || "ChangeMe!123";

  await prisma.platformUser.upsert({
    where: { email: superAdminEmail },
    update: {},
    create: {
      email: superAdminEmail,
      name: "Super Admin",
      role: "SUPER_ADMIN",
      status: "ACTIVE",
      passwordHash: await bcrypt.hash(superAdminPassword, 12),
    },
  });
  console.log(`Super Admin ready: ${superAdminEmail}`);

  await seedPlans();

  if (process.env.SEED_DEMO_DATA === "true") {
    await seedDemoData();
  }

  console.log("Seed complete.");
}

async function seedPlans() {
  const plans = [
    {
      name: "Starter",
      planType: "STARTER",
      description: "Single branch, core membership and attendance",
      priceMonthly: 5000,
      priceAnnual: 50000,
      trialDays: 14,
      maxBranches: 1,
      maxUsers: 50,
      maxMembers: 500,
      sortOrder: 1,
    },
    {
      name: "Growth",
      planType: "GROWTH",
      description: "Multiple branches, finance, departments and events",
      priceMonthly: 15000,
      priceAnnual: 150000,
      trialDays: 14,
      maxBranches: 10,
      maxUsers: 200,
      maxMembers: 2000,
      sortOrder: 2,
    },
    {
      name: "Enterprise",
      planType: "ENTERPRISE",
      description: "Unlimited branches, custom roles, priority support",
      priceMonthly: 35000,
      priceAnnual: 350000,
      trialDays: 30,
      maxBranches: 999,
      maxUsers: 9999,
      maxMembers: 99999,
      sortOrder: 3,
    },
  ];

  for (const p of plans) {
    await prisma.subscriptionPlan.upsert({
      where: { name: p.name },
      update: p,
      create: p,
    });
  }
  console.log("Subscription plans seeded.");
}

async function seedDemoData() {
  console.log("Seeding demo tenant...");

  const demoTenant = await prisma.tenant.upsert({
    where: { subdomain: "gracechapel" },
    update: {},
    create: {
      name: "Grace Chapel International",
      subdomain: "gracechapel",
      slug: "grace-chapel",
      planType: "GROWTH",
      status: "ACTIVE",
    },
  });

  const hq = await prisma.branch.upsert({
    where: { code: "HQ-GRACE" },
    update: { tenantId: demoTenant.id },
    create: {
      tenantId: demoTenant.id,
      name: "Headquarters",
      code: "HQ-GRACE",
      isHeadquarters: true,
      address: "12 Chapel Road, Ikeja, Lagos",
      phone: "+234 800 000 0000",
    },
  });

  await prisma.churchSetting.create({
    data: { tenantId: demoTenant.id, currency: "NGN" },
  }).catch(() => {});

  // License for the demo tenant
  await prisma.license.upsert({
    where: { key: "CHMS-DEMO-0001-0001-0000" },
    update: { status: "ACTIVE", tenantId: demoTenant.id },
    create: {
      key: "CHMS-DEMO-0001-0001-0000",
      status: "ACTIVE",
      validityDays: 365,
      planType: "GROWTH",
      maxBranches: 10,
      maxUsers: 200,
      maxMembers: 2000,
      activatedAt: new Date(),
      expiresAt: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
      tenantId: demoTenant.id,
      churchName: demoTenant.name,
      createdBy: "SEED",
      licenseEvents: {
        create: {
          eventType: "activation",
          description: "Demo license activated by seed",
        },
      },
    },
  });

  // Church admin
  const adminEmail = "admin@gracechapel.demo";
  const admin = await prisma.platformUser.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Grace Chapel Admin",
      role: "CHURCH_ADMIN",
      status: "ACTIVE",
      passwordHash: await bcrypt.hash("Admin1234!", 12),
      tenantId: demoTenant.id,
      branchId: hq.id,
    },
  });

  // Departments
  const depts = [
    ["Choir", "CHOIR"],
    ["Ushering", "USHERING"],
    ["Media", "MEDIA"],
    ["Children's Church", "CHILDRENS"],
    ["Evangelism", "EVANGELISM"],
  ];
  const deptMap = {};
  for (const [name, code] of depts) {
    deptMap[code] = await prisma.department.upsert({
      where: {
        tenantId_code: { tenantId: demoTenant.id, code },
      },
      update: {},
      create: {
        tenantId: demoTenant.id,
        name,
        code,
        branchId: hq.id,
      },
    });
  }

  // Members
  const samples = [
    ["Adaeze Okafor", "FEMALE", "CHOIR"],
    ["Chinedu Eze", "MALE", "USHERING"],
    ["Fatima Bello", "FEMALE", "CHILDRENS"],
    ["Ibrahim Musa", "MALE", "MEDIA"],
    ["Ngozi Umeh", "FEMALE", "CHOIR"],
  ];
  for (let i = 0; i < samples.length; i++) {
    const [fullName, gender, deptCode] = samples[i];
    const memberIdNumber = `GC-000${i + 1}`;
    const existing = await prisma.memberProfile.findUnique({
      where: { tenantId_memberIdNumber: { tenantId: demoTenant.id, memberIdNumber } },
    });
    if (!existing) {
      await prisma.memberProfile.create({
        data: {
          tenantId: demoTenant.id,
          fullName,
          gender,
          email: `member${i + 1}@gracechapel.demo`,
          phone: `+23480${1000000 + i}`,
          branchId: hq.id,
          departmentId: deptMap[deptCode]?.id ?? null,
          memberIdNumber,
          dateJoined: new Date(Date.now() - (i + 1) * 86400000 * 90),
        },
      });
    }
  }

  // A sample attendance session + records for today
  const session = await prisma.attendanceSession.create({
    data: {
      tenantId: demoTenant.id,
      branchId: hq.id,
      serviceType: "main",
      serviceName: "Sunday Service",
      serviceDate: new Date(),
    },
  });
  const members = await prisma.memberProfile.findMany({
    where: { tenantId: demoTenant.id },
    take: 3,
  });
  for (const m of members) {
    await prisma.attendanceRecord.create({
      data: {
        tenantId: demoTenant.id,
        attendanceSessionId: session.id,
        memberId: m.id,
        checkedInAt: new Date(),
      },
    });
  }

  // A sample income transaction
  await prisma.financialTransaction.create({
    data: {
      tenantId: demoTenant.id,
      type: "income",
      categoryName: "Offerings",
      amount: 150000,
      description: "Sunday general offerings",
      paymentMethod: "cash",
      reference: `SEED-OFF-${Date.now()}`,
      transactionDate: new Date(),
      recordedBy: admin.email,
    },
  });

  console.log('Demo tenant "gracechapel" seeded.');
  console.log(`Church admin: ${adminEmail} / Admin1234!`);
}

main()
  .catch((e) => {
    console.error("Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
