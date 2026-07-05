"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { setApiAccessToken, type ApiError } from "@/services/api";
import {
  login,
  register,
  startOAuth,
  updateCurrentUserProfile,
} from "./auth.service";
import type {
  AuthProvider,
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  AuthUser,
  UpdateProfileRequest,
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

export function useUpdateProfileMutation() {
  const queryClient = useQueryClient();

  return useMutation<AuthUser, ApiError, UpdateProfileRequest>({
    meta: {
      loadingMessage: "Menyimpan nama panggilan...",
      successMessage: "Nama panggilan tersimpan.",
    },
    mutationFn: updateCurrentUserProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["auth"] });
    },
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
