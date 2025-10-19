// Subject and Lesson types

export interface Subject {
  id: number;
  name: string;
  icon: string;
  description: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: number;
  title: string;
  completed: boolean;
}

export interface SubjectCompletion {
  id: number;
  studentId: number;
  subjectId: number;
  stepen: number;
  completedAt: string;
  mualimId: number;
  grade: "odlican" | "vrlo-dobar" | "dobar" | "dovoljan";
  finalScore: number;
  certificateIssued: boolean;
  notes?: string;
  classId: number;
  oblastNaziv: string;
}
