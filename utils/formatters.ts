import { format, formatDistanceToNow, isToday, isYesterday } from "date-fns";

// Format date for display
export function formatDate(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;

  if (isToday(d)) {
    return format(d, "'Today at' h:mm a");
  }

  if (isYesterday(d)) {
    return format(d, "'Yesterday at' h:mm a");
  }

  return format(d, "MMM d, yyyy 'at' h:mm a");
}

// Format date short
export function formatDateShort(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;

  if (isToday(d)) {
    return format(d, "h:mm a");
  }

  if (isYesterday(d)) {
    return "Yesterday";
  }

  return format(d, "MMM d");
}

// Format relative time
export function formatRelativeTime(date: string | Date): string {
  const d = typeof date === "string" ? new Date(date) : date;
  return formatDistanceToNow(d, { addSuffix: true });
}

// Format file size
export function formatFileSize(bytes: number): string {
  if (bytes === 0) return "0 B";

  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + " " + sizes[i];
}

// Get initials from name
export function getInitials(name: string | null | undefined): string {
  if (!name) return "?";

  const parts = name.trim().split(" ");
  if (parts.length === 1) {
    return parts[0].charAt(0).toUpperCase();
  }

  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

// Truncate text
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength - 3) + "...";
}
