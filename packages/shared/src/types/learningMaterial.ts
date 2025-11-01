// Learning Material types

export type LearningMaterialType = 'image' | 'pdf' | 'text' | 'link';

export interface LearningMaterial {
  id: number;
  classId: number;
  oblastNaziv: string;
  subjectId: number;
  type: LearningMaterialType;
  title: string;
  description?: string;
  content?: string;        // Za tekstualni sadržaj ili URL
  fileUrl?: string;        // Za slike i PDF-ove (simuliran URL)
  thumbnailUrl?: string;   // Preview za slike
  uploadedBy: number;      // mualimId
  uploadedAt: string;      // ISO date string
  organization_id?: string;// Multi-tenancy
}
