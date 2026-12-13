export const env = {
  apiUrl:
    import.meta.env.VITE_API_URL ||
    (typeof window !== "undefined" && window.location.hostname === "localhost"
      ? "http://localhost:5001"
      : "https://api.yuktitechsolution.com"),
  adminUrl: import.meta.env.VITE_ADMIN_URL || "http://localhost:5174",
} as const;
