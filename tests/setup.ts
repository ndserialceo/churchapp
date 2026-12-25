"use strict";

import { afterEach, vi } from "vitest";
import { prisma } from "@/lib/prisma";

// Mock Prisma client
vi.mock("@/lib/prisma", () => {
  const mockPrisma = {
    platformUser: {
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    tenant: {
      create: vi.fn(),
      findUnique: vi.fn(),
      findMany: vi.fn(),
      update: vi.fn(),
      deleteMany: vi.fn(),
    },
    license: {
      create: vi.fn(),
      findUnique: vi.fn(),
      update: vi.fn(),
    },
    memberProfile: {
      create: vi.fn(),
      findMany: vi.fn(),
      count: vi.fn(),
      deleteMany: vi.fn(),
    },
    financialTransaction: {
      create: vi.fn(),
      aggregate: vi.fn(),
      findMany: vi.fn(),
    },
    attendanceRecord: {
      count: vi.fn(),
      create: vi.fn(),
    },
    attendanceSession: {
      create: vi.fn(),
      delete: vi.fn(),
    },
  };

  return { prisma: mockPrisma };
});

afterEach(async () => {
  await vi.clearAllMocks();
});