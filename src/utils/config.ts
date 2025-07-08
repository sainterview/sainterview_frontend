export const API_BASE_URL =
  process.env.NODE_ENV === "production"
    ? "https://api.sainterview.in" // Your production API URL
    : process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:3000";
