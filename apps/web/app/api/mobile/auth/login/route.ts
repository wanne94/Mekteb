/**
 * Mobile Authentication Login API Route
 *
 * POST /api/mobile/auth/login - Authenticate mobile user and return JWT token
 */

import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { prisma } from "../../../../../lib/prisma";
import { logger } from "../../../../../lib/utils/logger";

interface LoginRequest {
  email: string;
  password: string;
  organizationId: string;
}

interface LoginResponse {
  success: boolean;
  token: string;
  user: {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    role: "DIJETE" | "RODITELJ";
    profileImage?: string;
  };
  organizationId: string;
}

/**
 * Get JWT secret from environment
 */
const getJwtSecret = (): string => {
  const secret = process.env.NEXTAUTH_SECRET || process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT secret is not configured");
  }
  return secret;
};

/**
 * Generate JWT token for mobile authentication
 */
const generateToken = (
  userId: string,
  email: string,
  role: string,
  organizationId: string
): string => {
  const secret = getJwtSecret();

  return jwt.sign(
    {
      userId,
      email,
      role,
      organizationId,
      type: "mobile",
    },
    secret,
    {
      expiresIn: "30d", // Token valid for 30 days
    }
  );
};

export async function POST(request: NextRequest) {
  try {
    const body: LoginRequest = await request.json();
    const { email, password, organizationId } = body;

    // Validation
    if (!email || !password || !organizationId) {
      return NextResponse.json(
        { error: "Email, password i organizationId su obavezni" },
        { status: 400 }
      );
    }

    // Find user account by email
    const userAccount = await prisma.userAccount.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!userAccount) {
      logger.warn(`Mobile login attempt for non-existent email: ${email}`);
      return NextResponse.json(
        { error: "Pogrešan email ili lozinka" },
        { status: 401 }
      );
    }

    // Check if account is active
    if (userAccount.status !== "ACTIVE") {
      logger.warn(`Mobile login attempt for suspended account: ${email}`);
      return NextResponse.json(
        { error: "Korisnički račun je suspendovan" },
        { status: 403 }
      );
    }

    // Verify password with bcrypt
    const isPasswordValid = await bcrypt.compare(
      password,
      userAccount.passwordHash
    );

    if (!isPasswordValid) {
      logger.warn(`Failed mobile login attempt for email: ${email}`);
      return NextResponse.json(
        { error: "Pogrešan email ili lozinka" },
        { status: 401 }
      );
    }

    // Find membership for this organization
    const membership = await prisma.organizationMembership.findFirst({
      where: {
        userId: userAccount.id,
        organizationId: organizationId,
      },
      include: {
        organization: true,
      },
    });

    if (!membership) {
      logger.warn(
        `Mobile user ${email} attempted to access org ${organizationId} without membership`
      );
      return NextResponse.json(
        { error: "Nemate pristup ovoj organizaciji" },
        { status: 403 }
      );
    }

    // Check if membership is active
    if (membership.status !== "ACTIVE") {
      logger.warn(
        `Mobile user ${email} has suspended membership in org ${organizationId}`
      );
      return NextResponse.json(
        { error: "Vaš pristup ovoj organizaciji je suspendovan" },
        { status: 403 }
      );
    }

    // Only allow DIJETE and RODITELJ roles for mobile
    if (membership.role !== "DIJETE" && membership.role !== "PARENT") {
      logger.warn(
        `Mobile login attempt with unsupported role: ${membership.role} for user ${email}`
      );
      return NextResponse.json(
        { error: "Vaša uloga nema pristup mobilnoj aplikaciji" },
        { status: 403 }
      );
    }

    // Generate JWT token
    const token = generateToken(
      userAccount.id,
      userAccount.email,
      membership.role === "PARENT" ? "RODITELJ" : "DIJETE",
      organizationId
    );

    logger.info(
      `Successful mobile login for ${email} in org ${organizationId} with role ${membership.role}`
    );

    // Return response in mobile-friendly format
    const response: LoginResponse = {
      success: true,
      token,
      user: {
        id: userAccount.id,
        email: userAccount.email,
        firstName: userAccount.firstName,
        lastName: userAccount.lastName,
        role: membership.role === "PARENT" ? "RODITELJ" : "DIJETE",
        profileImage: userAccount.avatarUrl || undefined,
      },
      organizationId,
    };

    return NextResponse.json(response);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    const errorStack = error instanceof Error ? error.stack : undefined;
    logger.error("Mobile login error:", { message: errorMessage, stack: errorStack });
    console.error("Mobile login error details:", errorMessage, errorStack);
    return NextResponse.json(
      { error: "Greška prilikom prijave" },
      { status: 500 }
    );
  }
}
