import { NextRequest, NextResponse } from "next/server";
import { getMaterialsByLesson, createMaterial } from "@/lib/db/materials";
import { getLessonById } from "@/lib/db/lessons";
import type { MaterialType } from "@/lib/generated/prisma";

/**
 * GET /api/lessons/[id]/materials
 * Dohvati materijale za specifičnu lekciju
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get("organizationId");

    // Dohvati lekciju da provjerimo da postoji
    const lesson = await getLessonById(id);
    if (!lesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    // Dohvati materijale za lekciju
    const materials = await getMaterialsByLesson(id, organizationId || undefined);

    return NextResponse.json({
      lessonId: id,
      lessonTitle: lesson.title,
      materials: materials.map((m) => ({
        id: m.id,
        type: m.type,
        title: m.title,
        description: m.description,
        content: m.content,
        fileUrl: m.fileUrl,
        thumbnailUrl: m.thumbnailUrl,
        createdAt: m.createdAt,
      })),
    });
  } catch (error) {
    console.error("Error fetching lesson materials:", error);
    return NextResponse.json(
      { error: "Failed to fetch lesson materials" },
      { status: 500 }
    );
  }
}

/**
 * POST /api/lessons/[id]/materials
 * Kreiraj novi materijal za lekciju
 */
export async function POST(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: lessonId } = await params;
    const body = await request.json();

    // Provjeri da lekcija postoji
    const lesson = await getLessonById(lessonId);
    if (!lesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    // Validacija obaveznih polja
    if (!body.organizationId) {
      return NextResponse.json(
        { error: "organizationId is required" },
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
        { error: "uploadedBy is required" },
        { status: 400 }
      );
    }

    // Validiraj tip materijala
    const validTypes: MaterialType[] = ["IMAGE", "PDF", "TEXT", "LINK"];
    if (!validTypes.includes(body.type)) {
      return NextResponse.json(
        { error: "Invalid type. Must be: IMAGE, PDF, TEXT, or LINK" },
        { status: 400 }
      );
    }

    // Kreiraj materijal
    const material = await createMaterial({
      organizationId: body.organizationId,
      lessonId: lessonId,
      type: body.type,
      title: body.title,
      description: body.description,
      content: body.content,
      fileUrl: body.fileUrl,
      thumbnailUrl: body.thumbnailUrl,
      uploadedBy: body.uploadedBy,
    });

    return NextResponse.json(
      {
        id: material.id,
        type: material.type,
        title: material.title,
        description: material.description,
        content: material.content,
        fileUrl: material.fileUrl,
        thumbnailUrl: material.thumbnailUrl,
        lessonId: material.lessonId,
        createdAt: material.createdAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating lesson material:", error);
    return NextResponse.json(
      { error: "Failed to create lesson material" },
      { status: 500 }
    );
  }
}
