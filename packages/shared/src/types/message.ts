// Message types

export interface Message {
  id: number;
  organization_id?: string;    // ADDED: Tenant isolation
  senderId: number;
  senderType: "parent" | "mualim";
  receiverId: number;
  receiverType: "parent" | "mualim";
  studentId: number;
  subject: string;
  content: string;
  createdAt: string;
  read: boolean;
}
