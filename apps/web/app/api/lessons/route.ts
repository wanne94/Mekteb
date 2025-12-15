import { NextRequest, NextResponse } from "next/server";
import {
  getLessons,
  getLessonsByStepen,
  getLessonsWithMaterialsCount,
  getLessonsByStepenWithMaterialsCount,
} from "@/lib/db/lessons";

/**
 * GET /api/lessons
 * Dohvati sve lekcije ili filtriraj po stepenu
 * Query params:
 *   - stepen: broj stepena (1-4)
 *   - organizationId: ID organizacije (za filtriranje materijala)
 *   - includeMaterialsCount: "true" za uključivanje broja materijala
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const stepen = searchParams.get("stepen");
    const organizationId = searchParams.get("organizationId");
    const includeMaterialsCount = searchParams.get("includeMaterialsCount") === "true";

    let lessons;

    if (includeMaterialsCount) {
      // Dohvati lekcije sa brojem materijala
      if (stepen) {
        lessons = await getLessonsByStepenWithMaterialsCount(
          parseInt(stepen),
          organizationId || undefined
        );
      } else {
        lessons = await getLessonsWithMaterialsCount(organizationId || undefined);
      }
    } else {
      // Standardni dohvat bez broja materijala
      if (stepen) {
        lessons = await getLessonsByStepen(parseInt(stepen));
      } else {
        lessons = await getLessons();
      }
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
