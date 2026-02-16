export interface Agent {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  category: 'A' | 'B' | 'C';
  rank: string;
  grade: string;
  dateOfBirth: string;
  placeOfAssignment: string;
  department: string;
  province: string;
  directorate: string;
  createdAt: string;
  updatedAt: string;
}
export interface Assignment {
  id: string;
  agentId: string;
  agentName: string;
  fromDepartment: string;
  toDepartment: string;
  fromProvince: string;
  toProvince: string;
  date: string;
  assignedBy: string;
}
export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  receiverId: string;
  receiverName: string;
  content: string;
  timestamp: string;
  isAbsenceReport?: boolean;
}
export interface Memo {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  content: string;
  pinned: boolean;
  timestamp: string;
}
export interface AppNotification {
  id: string;
  type: 'assignment' | 'system' | 'memo';
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  agentId?: string;
}
export interface Province {
  id: string;
  name: string;
  capital: string;
  offices: string[];
}
export interface Directorate {
  id: string;
  name: string;
  services: { id: string; name: string; units: string[] }[];
}
export type PageView = 'login' | 'dashboard' | 'agents' | 'agent-form' | 'chat' | 'channel' | 'notifications';