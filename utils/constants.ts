// API Configuration
export const API_URL = process.env.EXPO_PUBLIC_API_URL || "";

// Azure AD Configuration
export const AZURE_AD_CONFIG = {
  clientId: process.env.EXPO_PUBLIC_AZURE_AD_CLIENT_ID || "",
  tenantId: process.env.EXPO_PUBLIC_AZURE_AD_TENANT_ID || "",
  scopes: ["openid", "profile", "email", "User.Read"],
};

// File upload configuration
export const FILE_CONFIG = {
  maxSize: 10 * 1024 * 1024, // 10MB
  allowedTypes: [
    "image/png",
    "image/jpeg",
    "image/gif",
    "image/webp",
    "application/pdf",
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "application/vnd.ms-excel",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "text/plain",
    "text/csv",
  ],
  allowedExtensions: [
    ".png",
    ".jpg",
    ".jpeg",
    ".gif",
    ".webp",
    ".pdf",
    ".doc",
    ".docx",
    ".xls",
    ".xlsx",
    ".txt",
    ".csv",
  ],
};

// Pagination
export const DEFAULT_PAGE_SIZE = 20;

// Status options for selects
export const STATUS_OPTIONS = [
  { value: "OPEN", label: "Open" },
  { value: "IN_PROGRESS", label: "In Progress" },
  { value: "WAITING", label: "Waiting" },
  { value: "RESOLVED", label: "Resolved" },
  { value: "CLOSED", label: "Closed" },
] as const;

// Priority options for selects
export const PRIORITY_OPTIONS = [
  { value: "LOW", label: "Low" },
  { value: "MEDIUM", label: "Medium" },
  { value: "HIGH", label: "High" },
  { value: "URGENT", label: "Urgent" },
] as const;
