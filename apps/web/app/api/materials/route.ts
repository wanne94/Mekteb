import { NextRequest, NextResponse } from "next/server";
import { getMaterialsByOrganization, createMaterial } from "@/lib/db/materials";
import type { MaterialType } from "@/lib/generated/prisma";

/**
 * GET /api/materials
 * Get all learning materials
 * Query params:
 *  - organizationId (required)
 *  - subjectId (optional)
 *  - type (optional): IMAGE, PDF, TEXT, LINK
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get("organizationId");
    const lessonId = searchParams.get("lessonId");
    const stepen = searchParams.get("stepen");
    const type = searchParams.get("type") as MaterialType | null;

    if (!organizationId) {
      return NextResponse.json(
        { error: "organizationId is required" },
        { status: 400 }
      );
    }

    const materials = await getMaterialsByOrganization(organizationId, {
      lessonId: lessonId || undefined,
      stepen: stepen ? parseInt(stepen, 10) : undefined,
      type: type || undefined,
    });

    return NextResponse.json(materials);
  } catch (error) {
    console.error("Error in GET /api/materials:", error);
    return NextResponse.json(
      { error: "Failed to fetch materials" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/materials
 * Create new learning material
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate required fields
    if (!body.organizationId) {
      return NextResponse.json(
        { error: "organizationId is required" },
        { status: 400 }
      );
    }

    if (!body.lessonId) {
      return NextResponse.json(
        { error: "lessonId is required" },
        { status: 400 }
      );
    }

    if (!body.type) {
      return NextResponse.json(
        { error: "type is required" },
        { status: 400 }
      );
    }

    if (!body.title) {
      return NextResponse.json(
        { error: "title is required" },
        { status: 400 }
      );
    }

    if (!body.uploadedBy) {
      return NextResponse.json(
        { error: "uploadedBy (mualimId) is required" },
        { status: 400 }
      );
    }

    // Validate type
    const validTypes: MaterialType[] = ["IMAGE", "PDF", "TEXT", "LINK"];
    if (!validTypes.includes(body.type)) {
      return NextResponse.json(
        { error: "Invalid type. Must be: IMAGE, PDF, TEXT, or LINK" },
        { status: 400 }
      );
    }

    const material = await createMaterial({
      organizationId: body.organizationId,
      lessonId: body.lessonId,
      type: body.type,
      title: body.title,
      description: body.description,
      content: body.content,
      fileUrl: body.fileUrl,
      thumbnailUrl: body.thumbnailUrl,
      uploadedBy: body.uploadedBy,
    });

    return NextResponse.json(material, { status: 201 });
  } catch (error) {
    console.error("Error in POST /api/materials:", error);
    return NextResponse.json(
      { error: "Failed to create material" },
      { status: 500 }
    );
  }
}
