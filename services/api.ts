import axios, { AxiosError, type AxiosInstance } from "axios";
import { API_URL } from "@/utils/constants";
import { getValidAccessToken, signOut } from "./auth";
import type {
  Ticket,
  Inbox,
  User,
  TicketComment,
  DashboardStats,
  TicketListParams,
  TicketListResponse,
  UpdateTicketRequest,
  AddCommentRequest,
  CreateInboxRequest,
  UpdateInboxRequest,
  UpdateUserRequest,
  UploadResponse,
} from "@/types";

// Create axios instance
const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const token = await getValidAccessToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Token is invalid, sign out
      await signOut();
    }
    return Promise.reject(error);
  }
);

// ==================== Dashboard ====================

export async function getDashboardStats(): Promise<DashboardStats> {
  // Note: If the web API doesn't have this endpoint, we compute from tickets
  const response = await api.get<DashboardStats>("/api/dashboard/stats");
  return response.data;
}

// ==================== Tickets ====================

export async function getTickets(
  params?: TicketListParams
): Promise<TicketListResponse> {
  const response = await api.get<TicketListResponse>("/api/tickets", {
    params,
  });
  return response.data;
}

export async function getTicket(id: string): Promise<Ticket> {
  const response = await api.get<Ticket>(`/api/tickets/${id}`);
  return response.data;
}

export async function updateTicket(
  id: string,
  data: UpdateTicketRequest
): Promise<Ticket> {
  const response = await api.patch<Ticket>(`/api/tickets/${id}`, data);
  return response.data;
}

export async function addComment(
  ticketId: string,
  data: AddCommentRequest
): Promise<TicketComment> {
  const response = await api.post<TicketComment>(
    `/api/tickets/${ticketId}/comments`,
    data
  );
  return response.data;
}

// ==================== Inboxes ====================

export async function getInboxes(): Promise<Inbox[]> {
  const response = await api.get<Inbox[]>("/api/inboxes");
  return response.data;
}

export async function getInbox(id: string): Promise<Inbox> {
  const response = await api.get<Inbox>(`/api/inboxes/${id}`);
  return response.data;
}

export async function createInbox(data: CreateInboxRequest): Promise<Inbox> {
  const response = await api.post<Inbox>("/api/inboxes", data);
  return response.data;
}

export async function updateInbox(
  id: string,
  data: UpdateInboxRequest
): Promise<Inbox> {
  const response = await api.patch<Inbox>(`/api/inboxes/${id}`, data);
  return response.data;
}

// ==================== Users ====================

export async function getUsers(): Promise<User[]> {
  const response = await api.get<User[]>("/api/users");
  return response.data;
}

export async function getUser(id: string): Promise<User> {
  const response = await api.get<User>(`/api/users/${id}`);
  return response.data;
}

export async function updateUser(
  id: string,
  data: UpdateUserRequest
): Promise<User> {
  const response = await api.patch<User>(`/api/users/${id}`, data);
  return response.data;
}

// ==================== Attachments ====================

export async function uploadAttachment(
  ticketId: string,
  fileUri: string,
  filename: string,
  mimeType: string
): Promise<UploadResponse> {
  const formData = new FormData();
  formData.append("ticketId", ticketId);
  formData.append("file", {
    uri: fileUri,
    name: filename,
    type: mimeType,
  } as any);

  const token = await getValidAccessToken();

  const response = await fetch(`${API_URL}/api/attachments/upload`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  if (!response.ok) {
    throw new Error("Upload failed");
  }

  return response.json();
}

export async function getAttachmentUrl(id: string): Promise<string> {
  const response = await api.get<{ url: string }>(`/api/attachments/${id}`);
  return response.data.url;
}

export async function deleteAttachment(id: string): Promise<void> {
  await api.delete(`/api/attachments/${id}`);
}

// Export the api instance for custom requests
export { api };
