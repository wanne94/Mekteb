import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

/**
 * GET /api/mobile/sync
 *
 * Endpoint za offline sync mobilne aplikacije.
 * Vraća lekcije i materijale modificirane nakon datog timestampa.
 *
 * Query params:
 *   - since: ISO timestamp (opciono) - vraća samo podatke modificirane nakon ovog vremena
 *   - organizationId: ID organizacije (opciono) - filtrira materijale po organizaciji
 *   - stepen: broj stepena 1-4 (opciono) - filtrira lekcije po stepenu
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sinceParam = searchParams.get("since");
    const organizationId = searchParams.get("organizationId");
    const stepenParam = searchParams.get("stepen");

    // Parse timestamp if provided
    const since = sinceParam ? new Date(sinceParam) : null;
    const stepen = stepenParam ? parseInt(stepenParam) : undefined;

    // Validate since date
    if (sinceParam && isNaN(since!.getTime())) {
      return NextResponse.json(
        { error: "Invalid 'since' timestamp format. Use ISO 8601 format." },
        { status: 400 }
      );
    }

    // Build lesson query
    const lessonWhere: {
      updatedAt?: { gte: Date };
      stepen?: number;
    } = {};

    if (since) {
      lessonWhere.updatedAt = { gte: since };
    }

    if (stepen) {
      lessonWhere.stepen = stepen;
    }

    // Fetch lessons
    const lessons = await prisma.lesson.findMany({
      where: Object.keys(lessonWhere).length > 0 ? lessonWhere : undefined,
      orderBy: [{ stepen: "asc" }, { orderIndex: "asc" }],
    });

    // Build materials query
    const materialWhere: {
      updatedAt?: { gte: Date };
      organizationId?: string;
      lesson?: { stepen: number };
    } = {};

    if (since) {
      materialWhere.updatedAt = { gte: since };
    }

    if (organizationId) {
      materialWhere.organizationId = organizationId;
    }

    if (stepen) {
      materialWhere.lesson = { stepen };
    }

    // Fetch materials with lesson info
    const materials = await prisma.learningMaterial.findMany({
      where: Object.keys(materialWhere).length > 0 ? materialWhere : undefined,
      include: {
        lesson: {
          select: {
            id: true,
            title: true,
            stepen: true,
            orderIndex: true,
          },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    // Get server timestamp for next sync
    const serverTimestamp = new Date().toISOString();

    return NextResponse.json({
      success: true,
      serverTimestamp,
      data: {
        lessons,
        materials,
      },
      meta: {
        lessonsCount: lessons.length,
        materialsCount: materials.length,
        syncedSince: since?.toISOString() || null,
        filters: {
          organizationId: organizationId || null,
          stepen: stepen || null,
        },
      },
    });
  } catch (error) {
    console.error("Error in mobile sync:", error);
    return NextResponse.json(
      { error: "Failed to sync data" },
      { status: 500 }
    );
  }
}
