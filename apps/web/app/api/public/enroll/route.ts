import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * POST /api/public/enroll
 * Submit a public enrollment request
 * No authentication required - this creates a pending enrollment request
 * that a moderator will need to approve
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = ["firstName", "lastName", "dateOfBirth", "organizationId"];
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `${field} is required` },
          { status: 400 }
        );
      }
    }

    // Validate organization exists
    const organization = await prisma.organization.findUnique({
      where: { id: body.organizationId },
    });

    if (!organization) {
      return NextResponse.json(
        { error: "Organization not found" },
        { status: 404 }
      );
    }

    // For now, we store the enrollment request as a note in the system
    // In the future, this could be a separate EnrollmentRequest table
    const enrollmentData = {
      firstName: body.firstName,
      lastName: body.lastName,
      parentName: body.parentName || "",
      dateOfBirth: body.dateOfBirth,
      city: body.city || "",
      phone: body.phone || "",
      address: body.address || "",
      notes: body.notes || "",
      parentData: body.parentData || null,
      submittedAt: new Date().toISOString(),
    };

    // Log the enrollment request (in production, this would be stored in DB)
    console.log("New enrollment request:", {
      organizationId: body.organizationId,
      organizationName: organization.name,
      ...enrollmentData,
    });

    // TODO: In the future, create an EnrollmentRequest record in the database
    // For now, we just acknowledge the request

    return NextResponse.json({
      success: true,
      message: "Enrollment request submitted successfully",
      data: {
        organizationName: organization.name,
        studentName: `${body.firstName} ${body.lastName}`,
      },
    }, { status: 201 });

  } catch (error) {
    console.error("Error in POST /api/public/enroll:", error);
    return NextResponse.json(
      { error: "Failed to submit enrollment request" },
      { status: 500 }
    );
  }
}
