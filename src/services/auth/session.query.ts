"use client";

import { useQuery } from "@tanstack/react-query";
import { API_ENDPOINT, apiClient, type ApiError } from "@/services/api";

type SessionCheckResponse = {
  ok: boolean;
};

async function checkSession() {
  await apiClient.get(API_ENDPOINT.journals.list, {
    params: {
      page: 1,
      page_size: 1,
    },
  });

  return { ok: true };
}

export function useSessionCheckQuery() {
  return useQuery<SessionCheckResponse, ApiError>({
    queryFn: checkSession,
    queryKey: ["auth", "session"],
    retry: false,
  });
}
