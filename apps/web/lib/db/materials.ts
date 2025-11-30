import { prisma } from "../prisma";
import type { MaterialType, Prisma } from "../generated/prisma";

/**
 * Get all learning materials for an organization
 */
export async function getMaterialsByOrganization(
  organizationId: string,
  filters?: {
    lessonId?: string;
    stepen?: number;
    type?: MaterialType;
  }
) {
  const where: Prisma.LearningMaterialWhereInput = { organizationId };

  if (filters?.lessonId) {
    where.lessonId = filters.lessonId;
  }

  if (filters?.stepen) {
    where.lesson = { stepen: filters.stepen };
  }

  if (filters?.type) {
    where.type = filters.type;
  }

  const materials = await prisma.learningMaterial.findMany({
    where,
    include: {
      lesson: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return materials;
}

/**
 * Get material by ID
 */
export async function getMaterialById(materialId: string) {
  const material = await prisma.learningMaterial.findUnique({
    where: { id: materialId },
    include: {
      lesson: true,
      organization: true,
    },
  });

  return material;
}

/**
 * Create new learning material
 */
export async function createMaterial(data: {
  organizationId: string;
  lessonId: string;
  type: MaterialType;
  title: string;
  description?: string;
  content?: string;
  fileUrl?: string;
  thumbnailUrl?: string;
  uploadedBy: string; // mualimId
}) {
  const material = await prisma.learningMaterial.create({
    data,
    include: {
      lesson: true,
    },
  });

  return material;
}

/**
 * Update learning material
 */
export async function updateMaterial(
  materialId: string,
  data: {
    title?: string;
    description?: string;
    content?: string;
    fileUrl?: string;
    thumbnailUrl?: string;
  }
) {
  const material = await prisma.learningMaterial.update({
    where: { id: materialId },
    data,
    include: {
      lesson: true,
    },
  });

  return material;
}

/**
 * Delete learning material
 */
export async function deleteMaterial(materialId: string) {
  await prisma.learningMaterial.delete({
    where: { id: materialId },
  });

  return { success: true };
}

/**
 * Get materials by lesson
 */
export async function getMaterialsByLesson(
  lessonId: string,
  organizationId?: string
) {
  const where: Prisma.LearningMaterialWhereInput = { lessonId };

  if (organizationId) {
    where.organizationId = organizationId;
  }

  const materials = await prisma.learningMaterial.findMany({
    where,
    include: {
      lesson: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return materials;
}

/**
 * Get materials by stepen
 */
export async function getMaterialsByStepen(
  stepen: number,
  organizationId?: string
) {
  const where: Prisma.LearningMaterialWhereInput = {
    lesson: { stepen },
  };

  if (organizationId) {
    where.organizationId = organizationId;
  }

  const materials = await prisma.learningMaterial.findMany({
    where,
    include: {
      lesson: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return materials;
}
