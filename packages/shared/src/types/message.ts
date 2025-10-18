// Message types

export interface Message {
  id: number;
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
