// Calendar and Lesson Planning types

export interface CalendarEvent {
  id: number;
  mualimId: number;
  razredId: number;
  oblastNaziv?: string;
  subjectId?: number;
  title: string;
  description?: string;
  scheduledDate: string;
  startTime: string;
  endTime: string;
  status: "scheduled" | "completed" | "cancelled";
  createdAt: string;
}
