import axios, { AxiosError } from "axios";
import { normalizeApiError } from "./error";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_PATH ?? "/api/v1";
const AUTH_TOKEN_COOKIE_KEY = "auth_token";
const AUTH_TOKEN_STORAGE_KEY = "cermin.accessToken";

function normalizeAccessToken(token: string) {
  return token.trim().replace(/^Bearer\s+/i, "");
}

function getJwtExpiresInSeconds(token: string) {
  try {
    const encodedPayload = token.split(".")[1] ?? "";
    const base64Payload = encodedPayload
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(Math.ceil(encodedPayload.length / 4) * 4, "=");
    const payload = JSON.parse(window.atob(base64Payload));
    const expiresAt = Number(payload.exp);

    if (!expiresAt) {
      return undefined;
    }

    return Math.max(expiresAt - Math.floor(Date.now() / 1000), 0);
  } catch {
    return undefined;
  }
}

function setAuthCookie(token: string) {
  const maxAge = getJwtExpiresInSeconds(token);
  const maxAgePart = maxAge === undefined ? "" : `; max-age=${maxAge}`;

  document.cookie = `${AUTH_TOKEN_COOKIE_KEY}=${encodeURIComponent(
    token,
  )}; path=/; SameSite=Lax${maxAgePart}`;
}

function clearAuthCookie() {
  document.cookie = `${AUTH_TOKEN_COOKIE_KEY}=; path=/; max-age=0; SameSite=Lax`;
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      clearApiAccessToken();
    }

    return Promise.reject(normalizeApiError(error));
  },
);

export function setApiAccessToken(token: string) {
  if (typeof window === "undefined") {
    return;
  }

  const accessToken = normalizeAccessToken(token);

  window.localStorage.setItem(AUTH_TOKEN_STORAGE_KEY, accessToken);
  setAuthCookie(accessToken);
}

export function clearApiAccessToken() {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(AUTH_TOKEN_STORAGE_KEY);
  clearAuthCookie();
}
