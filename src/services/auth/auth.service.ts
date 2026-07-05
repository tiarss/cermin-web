import { API_ENDPOINT, apiClient } from "@/services/api";
import type {
  AuthProvider,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "./type";
import { getOAuthStartUrl } from "./oauth";

export async function register(payload: RegisterRequest) {
  const response = await apiClient.post<AuthResponse>(
    API_ENDPOINT.auth.register,
    payload,
  );

  return response.data;
}

export async function login(payload: LoginRequest) {
  const response = await apiClient.post<AuthResponse>(
    API_ENDPOINT.auth.login,
    payload,
  );

  return response.data;
}

export function startOAuth(provider: AuthProvider) {
  window.location.assign(getOAuthStartUrl(provider));
}
