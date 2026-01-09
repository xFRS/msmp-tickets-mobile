// User roles
export type UserRole = "ADMIN" | "AGENT";

// Ticket status
export type TicketStatus =
  | "OPEN"
  | "IN_PROGRESS"
  | "WAITING"
  | "RESOLVED"
  | "CLOSED";

// Ticket priority
export type TicketPriority = "LOW" | "MEDIUM" | "HIGH" | "URGENT";

// User model
export interface User {
  id: string;
  name: string | null;
  email: string | null;
  image: string | null;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Inbox model
export interface Inbox {
  id: string;
  name: string;
  email: string;
  description: string | null;
  color: string | null;
  isActive: boolean;
  newTicketAutoReply: string | null;
  closeTicketAutoReply: string | null;
  createdAt: string;
  updatedAt: string;
  _count?: {
    tickets: number;
    userAccess: number;
  };
}

// Attachment model
export interface Attachment {
  id: string;
  filename: string;
  contentType: string;
  size: number;
  blobUrl: string;
  ticketId: string | null;
  commentId: string | null;
  createdAt: string;
}

// Comment model
export interface TicketComment {
  id: string;
  content: string;
  isInternal: boolean;
  createdAt: string;
  updatedAt: string;
  ticketId: string;
  userId: string;
  user: User | null;
  attachments: Attachment[];
}

// Ticket model
export interface Ticket {
  id: string;
  ticketNumber: number;
  subject: string;
  description: string | null;
  status: TicketStatus;
  priority: TicketPriority;
  requesterEmail: string;
  requesterName: string | null;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
  closedAt: string | null;
  inboxId: string;
  assigneeId: string | null;
  inbox: Inbox;
  assignee: User | null;
  comments: TicketComment[];
  attachments: Attachment[];
}

// Dashboard stats
export interface DashboardStats {
  openTickets: number;
  inProgressTickets: number;
  resolvedToday: number;
  urgentTickets: number;
}

// Auth session
export interface AuthSession {
  accessToken: string;
  refreshToken: string | null;
  expiresAt: number;
  user: {
    id: string;
    name: string | null;
    email: string | null;
    image: string | null;
    role: UserRole;
  };
}
