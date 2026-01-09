/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Match web app colors from globals.css
        background: "#ffffff",
        foreground: "#0a0f1a",
        card: "#ffffff",
        "card-foreground": "#0a0f1a",
        primary: "#1a1f2e",
        "primary-foreground": "#f1f5f9",
        secondary: "#f1f5f9",
        "secondary-foreground": "#1a1f2e",
        muted: "#f1f5f9",
        "muted-foreground": "#6b7280",
        accent: "#f1f5f9",
        "accent-foreground": "#1a1f2e",
        destructive: "#ef4444",
        "destructive-foreground": "#f1f5f9",
        border: "#e5e7eb",
        input: "#e5e7eb",
        ring: "#0a0f1a",
        // Status colors
        "status-open": "#dbeafe",
        "status-open-text": "#1e40af",
        "status-progress": "#fef3c7",
        "status-progress-text": "#92400e",
        "status-waiting": "#f3e8ff",
        "status-waiting-text": "#7c3aed",
        "status-resolved": "#dcfce7",
        "status-resolved-text": "#166534",
        "status-closed": "#f3f4f6",
        "status-closed-text": "#374151",
        // Priority colors
        "priority-low": "#f3f4f6",
        "priority-low-text": "#374151",
        "priority-medium": "#dbeafe",
        "priority-medium-text": "#1e40af",
        "priority-high": "#fed7aa",
        "priority-high-text": "#c2410c",
        "priority-urgent": "#fee2e2",
        "priority-urgent-text": "#991b1b",
      },
      borderRadius: {
        DEFAULT: "0.5rem",
      },
    },
  },
  plugins: [],
};
