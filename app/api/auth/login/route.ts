import { NextResponse } from "next/server";
import { authenticateUser } from "@/lib/auth";
import { setAuthCookie, clearAuthCookie } from "@/lib/tenant";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { email, password, tenant } = body;

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required" },
        { status: 400 }
      );
    }

    const authResult = await authenticateUser(email, password);

    if (!authResult.user) {
      return NextResponse.json(
        { error: authResult.error || "Invalid credentials" },
        { status: 401 }
      );
    }

    // Set authentication cookie
    const response = NextResponse.json({
      user: authResult.user,
      tenantId: authResult.user.tenantId,
    });

    setAuthCookie(response, authResult.user.id);

    // If tenant specified, validate access
    if (tenant && authResult.user.tenantId) {
      const hasAccess = await validateTenantAccess(
        authResult.user.id,
        authResult.user.tenantId
      );
      if (!hasAccess) {
        return NextResponse.json(
          { error: "You don't have access to this tenant" },
          { status: 403 }
        );
      }
    }

    return response;
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}