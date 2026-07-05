import { API_ENDPOINT, apiClient, clearApiAccessToken } from "@/services/api";
import type {
  AuthProvider,
  AuthResponse,
  AuthUser,
  LoginRequest,
  RegisterRequest,
  UpdateProfileRequest,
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

export async function updateCurrentUserProfile(payload: UpdateProfileRequest) {
  const response = await apiClient.patch<AuthUser>(
    API_ENDPOINT.users.profile,
    payload,
  );

  return response.data;
}

export async function deleteCurrentUserAccount() {
  await apiClient.delete(API_ENDPOINT.users.me);
  clearApiAccessToken();
}

export function startOAuth(provider: AuthProvider) {
  window.location.assign(getOAuthStartUrl(provider));
}

export async function logout() {
  try {
    await fetch("/api/auth/logout", {
      credentials: "same-origin",
      method: "POST",
    });
  } finally {
    clearApiAccessToken();
  }
}
