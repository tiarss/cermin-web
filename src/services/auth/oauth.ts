import { API_ENDPOINT } from "@/services/api";
import type { AuthProvider } from "./type";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export function getOAuthStartUrl(provider: AuthProvider) {
  const endpoint =
    provider === "google" ? API_ENDPOINT.auth.google : API_ENDPOINT.auth.apple;

  if (!API_BASE_URL) {
    throw new Error(
      "NEXT_PUBLIC_API_URL belum terpasang. Restart dev server setelah mengubah .env.local.",
    );
  }

  return new URL(endpoint.replace(/^\//, ""), `${API_BASE_URL}/`).toString();
}
