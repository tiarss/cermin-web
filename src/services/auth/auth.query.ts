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
    mutationFn: register,
    onSuccess: persistAuthToken,
  });
}

export function useLoginMutation() {
  return useMutation<AuthResponse, ApiError, LoginRequest>({
    mutationFn: login,
    onSuccess: persistAuthToken,
  });
}

export function useStartOAuthMutation() {
  return useMutation<void, ApiError, AuthProvider>({
    mutationFn: async (provider) => startOAuth(provider),
  });
}
