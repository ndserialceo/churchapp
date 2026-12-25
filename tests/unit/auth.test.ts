"use strict";

import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { hashPassword, verifyPassword, authenticateUser } from "@/lib/auth";
import { PlatformUser } from "@prisma/client";

const mockUser: PlatformUser = {
  id: "1",
  email: "test@church.com",
  passwordHash: "",
  name: "Test User",
  role: "CHURCH_ADMIN",
  status: "ACTIVE",
  createdAt: new Date(),
  updatedAt: new Date(),
  lastLoginAt: null,
  tenantId: "1",
  branchId: "1",
};

describe("Auth utilities", () => {
  let password: string;

  beforeEach(() => {
    password = "SecurePass123!";
  });

  describe("hashPassword", () => {
    it("should hash a password successfully", async () => {
      const hashed = await hashPassword(password);
      expect(hashed).toBeDefined();
      expect(hashed).not.toBe(password);
      expect(hashed).toMatch(/\$2a\$12\$/);
    });

    it("should generate different hashes for same password", async () => {
      const hash1 = await hashPassword(password);
      const hash2 = await hashPassword(password);
      expect(hash1).not.toBe(hash2);
    });
  });

  describe("verifyPassword", () => {
    let hashed: string;

    beforeEach(async () => {
      hashed = await hashPassword(password);
    });

    it("should verify correct password", async () => {
      const isValid = await verifyPassword(password, hashed);
      expect(isValid).toBe(true);
    });

    it("should reject incorrect password", async () => {
      const isValid = await verifyPassword("WrongPassword", hashed);
      expect(isValid).toBe(false);
    });
  });

  describe("authenticateUser", () => {
    it("should authenticate user with correct credentials", async () => {
      const hashedPassword = await hashPassword(password);
      const result = await authenticateUser("test@church.com", password);
      expect(result.user).toBeDefined();
      expect(result.user.email).toBe("test@church.com");
      expect(result.error).toBeUndefined();
    });

    it("should reject user with invalid email", async () => {
      const result = await authenticateUser("invalid@example.com", password);
      expect(result.user).toBeNull();
      expect(result.error).toBe("Invalid email or password");
    });
  });
});