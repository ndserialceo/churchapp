import { prisma } from "@/lib/prisma";
import { cookies } from "next/headers";

const TENANT_COOKIE = "tenantId";

export function getTenantId(): string | null {
  const cookieStore = cookies();
  return cookieStore.get(TENANT_COOKIE)?.value || null;
}

export async function getTenantFromSubdomain(subdomain: string) {
  return prisma.tenant.findUnique({
    where: { subdomain },
  });
}

export async function getTenantById(id: string) {
  return prisma.tenant.findUnique({
    where: { id },
  });
}

export function setTenantCookie(tenantId: string) {
  const cookieStore = cookies();
  cookieStore.set(TENANT_COOKIE, tenantId, {
    path: "/",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });
}

export function clearTenantCookie() {
  const cookieStore = cookies();
  cookieStore.delete(TENANT_COOKIE);
}

export async function validateTenantAccess(
  userId: string,
  tenantId: string
): Promise<boolean> {
  const user = await prisma.platformUser.findUnique({
    where: { id: userId },
    select: { tenantId: true },
  });

  return user?.tenantId === tenantId;
}

export function isSuperAdmin(userId: string): Promise<boolean> {
  return prisma.platformUser
    .findUnique({
      where: { id: userId },
      select: { role: true },
    })
    .then((user) => user?.role === "SUPER_ADMIN");
}