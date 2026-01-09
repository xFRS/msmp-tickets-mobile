import type {
  Ticket,
  Inbox,
  User,
  TicketComment,
  Attachment,
  DashboardStats,
  TicketStatus,
  TicketPriority,
} from "./models";

// API Response wrapper
export interface ApiResponse<T> {
  data?: T;
  error?: string;
  message?: string;
}

// Ticket list params
export interface TicketListParams {
  status?: TicketStatus | "all";
  inboxId?: string | "all";
  assigneeId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

// Ticket list response
export interface TicketListResponse {
  tickets: Ticket[];
  total: number;
  page: number;
  limit: number;
  hasMore: boolean;
}

// Update ticket request
export interface UpdateTicketRequest {
  status?: TicketStatus;
  priority?: TicketPriority;
  assigneeId?: string | null;
}

// Add comment request
export interface AddCommentRequest {
  content: string;
  isInternal: boolean;
  attachmentIds?: string[];
}

// Create inbox request
export interface CreateInboxRequest {
  name: string;
  email: string;
  description?: string;
  color?: string;
  isActive?: boolean;
  newTicketAutoReply?: string;
  closeTicketAutoReply?: string;
}

// Update inbox request
export interface UpdateInboxRequest extends Partial<CreateInboxRequest> {}

// Update user request
export interface UpdateUserRequest {
  role?: "ADMIN" | "AGENT";
  isActive?: boolean;
  inboxIds?: string[];
}

// Upload response
export interface UploadResponse {
  id: string;
  filename: string;
  contentType: string;
  size: number;
}
