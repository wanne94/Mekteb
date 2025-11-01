// Learning Materials Mock Data and Helper Functions

import { LearningMaterial, LearningMaterialType } from '../types/learningMaterial';

// Mock data storage
let learningMaterials: LearningMaterial[] = [
  {
    id: 1,
    classId: 1,
    oblastNaziv: "Akaid",
    subjectId: 1, // Teuhid
    type: 'text',
    title: "Uvod u Teuhid",
    description: "Osnovni principi jedinstva Allaha (s.w.t.)",
    content: "Teuhid je osnova islamske vjere. To je priznanje da ne postoji bog osim Allaha i da On nema ravnoga. Teuhid se dijeli na tri vrste: Teuhid ar-Rububijje, Teuhid al-Uluhijje i Teuhid al-Esma' was-Sifat.",
    uploadedBy: 1,
    uploadedAt: "2025-10-25T10:00:00Z",
    organization_id: "mekteb-sarajevo"
  },
  {
    id: 2,
    classId: 1,
    oblastNaziv: "Akaid",
    subjectId: 1, // Teuhid
    type: 'link',
    title: "Video lekcija o Teuhidu",
    description: "YouTube video sa objašnjenjima",
    content: "https://www.youtube.com/watch?v=example",
    uploadedBy: 1,
    uploadedAt: "2025-10-26T14:30:00Z",
    organization_id: "mekteb-sarajevo"
  },
  {
    id: 3,
    classId: 1,
    oblastNaziv: "Taharet",
    subjectId: 2, // Abdest
    type: 'pdf',
    title: "Pravilno uzimanje abdesta",
    description: "Ilustrovano uputstvo za abdest",
    fileUrl: "/uploads/pdfs/abdest-uputstvo.pdf",
    thumbnailUrl: "/uploads/thumbnails/abdest-thumb.jpg",
    uploadedBy: 1,
    uploadedAt: "2025-10-27T09:15:00Z",
    organization_id: "mekteb-sarajevo"
  },
  {
    id: 4,
    classId: 1,
    oblastNaziv: "Taharet",
    subjectId: 2, // Abdest
    type: 'image',
    title: "Koraci abdesta",
    description: "Slika sa koracima abdesta",
    fileUrl: "/uploads/images/abdest-koraci.jpg",
    thumbnailUrl: "/uploads/images/abdest-koraci.jpg",
    uploadedBy: 1,
    uploadedAt: "2025-10-28T11:45:00Z",
    organization_id: "mekteb-sarajevo"
  }
];

// Counter for generating new IDs
let nextId = 5;

/**
 * Get all learning materials for a specific subject in a class and oblast
 */
export function getMaterialsForSubject(
  classId: number,
  oblastNaziv: string,
  subjectId: number
): LearningMaterial[] {
  return learningMaterials.filter(
    (material) =>
      material.classId === classId &&
      material.oblastNaziv === oblastNaziv &&
      material.subjectId === subjectId
  );
}

/**
 * Get a single learning material by ID
 */
export function getMaterialById(id: number): LearningMaterial | undefined {
  return learningMaterials.find((material) => material.id === id);
}

/**
 * Add a new learning material
 */
export function addMaterial(
  material: Omit<LearningMaterial, 'id' | 'uploadedAt'>
): LearningMaterial {
  const newMaterial: LearningMaterial = {
    ...material,
    id: nextId++,
    uploadedAt: new Date().toISOString(),
  };

  learningMaterials.push(newMaterial);
  return newMaterial;
}

/**
 * Delete a learning material by ID
 */
export function deleteMaterial(id: number): boolean {
  const index = learningMaterials.findIndex((material) => material.id === id);
  if (index !== -1) {
    learningMaterials.splice(index, 1);
    return true;
  }
  return false;
}

/**
 * Update a learning material
 */
export function updateMaterial(
  id: number,
  updates: Partial<Omit<LearningMaterial, 'id' | 'uploadedAt'>>
): LearningMaterial | undefined {
  const index = learningMaterials.findIndex((material) => material.id === id);
  if (index !== -1) {
    learningMaterials[index] = {
      ...learningMaterials[index],
      ...updates,
    };
    return learningMaterials[index];
  }
  return undefined;
}

/**
 * Get all learning materials (for admin purposes)
 */
export function getAllMaterials(): LearningMaterial[] {
  return [...learningMaterials];
}

/**
 * Get materials by type
 */
export function getMaterialsByType(type: LearningMaterialType): LearningMaterial[] {
  return learningMaterials.filter((material) => material.type === type);
}

/**
 * Get materials uploaded by a specific mualim
 */
export function getMaterialsByMualim(mualimId: number): LearningMaterial[] {
  return learningMaterials.filter((material) => material.uploadedBy === mualimId);
}
