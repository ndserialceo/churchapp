import { compare, hash } from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { RoleType, UserStatus } from "@prisma/client";

export async function hashPassword(password: string): Promise<string> {
  return hash(password, 12);
}

export async function verifyPassword(
  password: string,
  hashedPassword: string
): Promise<boolean> {
  return compare(password, hashedPassword);
}

export async function createUser({
  email,
  password,
  name,
  role,
  tenantId,
}: {
  email: string;
  password: string;
  name?: string;
  role?: RoleType;
  tenantId?: string;
}) {
  const hashedPassword = await hashPassword(password);
  return prisma.platformUser.create({
    data: {
      email,
      passwordHash: hashedPassword,
      name,
      role: role || RoleType.MEMBER,
      tenant: tenantId ? { connect: { id: tenantId } } : undefined,
    },
  });
}

export async function getUserByEmail(email: string) {
  return prisma.platformUser.findUnique({
    where: { email },
  });
}

export async function getUserById(id: string) {
  return prisma.platformUser.findUnique({
    where: { id },
  });
}

export async function authenticateUser(
  email: string,
  password: string
): Promise<{ user: any; error?: string }> {
  const user = await getUserByEmail(email);

  if (!user) {
    return { user: null, error: "Invalid email or password" };
  }

  const isValid = await verifyPassword(password, user.passwordHash);

  if (!isValid) {
    return { user: null, error: "Invalid email or password" };
  }

  return { user };
}