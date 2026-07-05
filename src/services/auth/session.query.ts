"use client";

import { useQuery } from "@tanstack/react-query";
import type { ApiError } from "@/services/api";
import { listJournals } from "@/services/journal";

type SessionCheckResponse = {
  ok: boolean;
};

async function checkSession() {
  await listJournals({
    page: 1,
    page_size: 1,
  });

  return { ok: true };
}

export function useSessionCheckQuery(enabled = true) {
  return useQuery<SessionCheckResponse, ApiError>({
    enabled,
    meta: {
      toast: false,
    },
    queryFn: checkSession,
    queryKey: ["auth", "session"],
    retry: false,
  });
}
