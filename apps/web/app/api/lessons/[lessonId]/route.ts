import { NextRequest, NextResponse } from "next/server";
import { getLessonById } from "@/lib/db/lessons";

/**
 * GET /api/lessons/[lessonId]
 * Dohvati pojedinačnu lekciju sa materijalima
 * Query params:
 *   - organizationId: ID organizacije (za filtriranje materijala)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ lessonId: string }> }
) {
  try {
    const { lessonId } = await params;
    const { searchParams } = new URL(request.url);
    const organizationId = searchParams.get("organizationId");

    if (!lessonId) {
      return NextResponse.json(
        { error: "Lesson ID is required" },
        { status: 400 }
      );
    }

    const lesson = await getLessonById(lessonId);

    if (!lesson) {
      return NextResponse.json(
        { error: "Lesson not found" },
        { status: 404 }
      );
    }

    // Filter materials by organization if provided
    if (organizationId && lesson.learningMaterials) {
      lesson.learningMaterials = lesson.learningMaterials.filter(
        (material) => material.organizationId === organizationId
      );
    }

    return NextResponse.json(lesson);
  } catch (error) {
    console.error("Error fetching lesson:", error);
    return NextResponse.json(
      { error: "Failed to fetch lesson" },
      { status: 500 }
    );
  }
}
