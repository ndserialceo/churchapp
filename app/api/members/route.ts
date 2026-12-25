import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getTenantId } from "@/lib/tenant";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const tenantId = getTenantId();
  const search = searchParams.get("search");
  const branchId = searchParams.get("branch");
  const departmentId = searchParams.get("department");
  const page = parseInt(searchParams.get("page") || "1");
  const limit = parseInt(searchParams.get("limit") || "20");
  const offset = (page - 1) * limit;

  const where: any = {
    tenantId,
    status: "active",
  };

  if (search) {
    where.OR = [
      { fullName: { contains: search, mode: "insensitive" } },
      { email: { contains: search, mode: "insensitive" } },
      { phone: { contains: search, mode: "insensitive" } },
    ];
  }

  if (branchId) {
    where.branchId = branchId;
  }

  if (departmentId) {
    where.departmentId = departmentId;
  }

  const [members, count] = await Promise.all([
    prisma.memberProfile.findMany({
      where,
      include: {
        branch: true,
        department: true,
      },
      take: limit,
      skip: offset,
      orderBy: { fullName: "asc" },
    }),
    prisma.memberProfile.count({ where }),
  ]);

  return NextResponse.json({
    data: members,
    meta: {
      total: count,
      page,
      limit,
      pages: Math.ceil(count / limit),
    },
  });
}

export async function POST(request: Request) {
  const tenantId = getTenantId();
  const body = await request.json();

  const {
    fullName,
    email,
    phone,
    gender,
    dateOfBirth,
    residentialAddress,
    occupation,
    maritalStatus,
    emergencyContact,
    nextOfKin,
    branchId,
    departmentId,
    fellowship,
    cellGroup,
    profilePhoto,
    memberIdNumber,
  } = body;

  const member = await prisma.memberProfile.create({
    data: {
      tenantId,
      fullName,
      email,
      phone,
      gender,
      dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : undefined,
      residentialAddress,
      occupation,
      maritalStatus,
      emergencyContact,
      nextOfKin,
      branchId,
      departmentId,
      fellowship,
      cellGroup,
      profilePhoto,
      memberIdNumber,
      membershipCategory: "regular",
    },
  });

  // Create family relationship if spouse exists
  if (nextOfKin?.spouseId) {
    await prisma.memberFamily.create({
      data: {
        tenantId,
        headMemberId: member.id,
        spouseMemberId: nextOfKin.spouseId,
      },
    });
  }

  return NextResponse.json({ data: member });
}