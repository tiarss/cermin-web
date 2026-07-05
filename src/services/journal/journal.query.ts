"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ApiError } from "@/services/api";
import {
  createJournal,
  deleteJournal,
  getJournal,
  listJournals,
} from "./journal.service";
import type {
  CreateJournalRequest,
  JournalEntry,
  JournalListParams,
  JournalListResponse,
} from "./type";

export const journalQueryKeys = {
  all: ["journals"] as const,
  detail: (id: number) => ["journals", id] as const,
  list: (params: JournalListParams) => ["journals", "list", params] as const,
};

export function useCreateJournalMutation() {
  const queryClient = useQueryClient();

  return useMutation<JournalEntry, ApiError, CreateJournalRequest>({
    mutationFn: createJournal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: journalQueryKeys.all });
    },
  });
}

export function useJournalsQuery(params: JournalListParams = {}) {
  return useQuery<JournalListResponse, ApiError>({
    queryFn: () => listJournals(params),
    queryKey: journalQueryKeys.list(params),
  });
}

export function useJournalQuery(id: number) {
  return useQuery<JournalEntry, ApiError>({
    enabled: Boolean(id),
    queryFn: () => getJournal(id),
    queryKey: journalQueryKeys.detail(id),
  });
}

export function useDeleteJournalMutation() {
  const queryClient = useQueryClient();

  return useMutation<void, ApiError, number>({
    mutationFn: deleteJournal,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: journalQueryKeys.all });
    },
  });
}
