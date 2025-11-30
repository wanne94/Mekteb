import { NextRequest, NextResponse } from "next/server";
import { getLessons, getLessonsByStepen } from "@/lib/db/lessons";

/**
 * GET /api/lessons
 * Dohvati sve lekcije ili filtriraj po stepenu
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stepen = searchParams.get("stepen");

    let lessons;
    if (stepen) {
      lessons = await getLessonsByStepen(parseInt(stepen));
    } else {
      lessons = await getLessons();
    }

    return NextResponse.json(lessons);
  } catch (error) {
    console.error("Error fetching lessons:", error);
    return NextResponse.json(
      { error: "Failed to fetch lessons" },
      { status: 500 }
    );
  }
}
