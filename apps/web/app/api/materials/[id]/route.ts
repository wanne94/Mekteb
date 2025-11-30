import { NextRequest, NextResponse } from "next/server";
import {
  getMaterialById,
  updateMaterial,
  deleteMaterial,
} from "@/lib/db/materials";

/**
 * GET /api/materials/[id]
 * Get material by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const material = await getMaterialById(id);

    if (!material) {
      return NextResponse.json(
        { error: "Material not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(material);
  } catch (error) {
    console.error("Error in GET /api/materials/[id]:", error);
    return NextResponse.json(
      { error: "Failed to fetch material" },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/materials/[id]
 * Update material
 */
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const material = await updateMaterial(id, {
      title: body.title,
      description: body.description,
      content: body.content,
      fileUrl: body.fileUrl,
      thumbnailUrl: body.thumbnailUrl,
    });

    return NextResponse.json(material);
  } catch (error) {
    console.error("Error in PUT /api/materials/[id]:", error);
    return NextResponse.json(
      { error: "Failed to update material" },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/materials/[id]
 * Delete material
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await deleteMaterial(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error in DELETE /api/materials/[id]:", error);
    return NextResponse.json(
      { error: "Failed to delete material" },
      { status: 500 }
    );
  }
}
