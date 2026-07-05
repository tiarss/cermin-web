"use client";

import { useMutation } from "@tanstack/react-query";
import { setApiAccessToken, type ApiError } from "@/services/api";
import { login, register, startOAuth } from "./auth.service";
import type {
  AuthProvider,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
} from "./type";

function persistAuthToken(response: AuthResponse) {
  setApiAccessToken(response.token);
}

export function useRegisterMutation() {
  return useMutation<AuthResponse, ApiError, RegisterRequest>({
    meta: {
      loadingMessage: "Membuat akun...",
      successMessage: "Akun berhasil dibuat. Selamat datang di Cermin.",
    },
    mutationFn: register,
    onSuccess: persistAuthToken,
  });
}

export function useLoginMutation() {
  return useMutation<AuthResponse, ApiError, LoginRequest>({
    meta: {
      loadingMessage: "Memproses login...",
      successMessage: "Berhasil masuk. Membuka ruang jurnalmu.",
    },
    mutationFn: login,
    onSuccess: persistAuthToken,
  });
}

export function useStartOAuthMutation() {
  return useMutation<void, ApiError, AuthProvider>({
    meta: {
      loadingMessage: "Menghubungkan login...",
      successMessage: "Menghubungkan ke penyedia login.",
    },
    mutationFn: async (provider) => startOAuth(provider),
  });
}
