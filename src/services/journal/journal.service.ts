import { API_ENDPOINT, apiClient, buildEndpoint } from "@/services/api";
import type {
  CreateJournalRequest,
  JournalEntry,
  JournalListParams,
  JournalListResponse,
} from "./type";

export async function createJournal(payload: CreateJournalRequest) {
  const response = await apiClient.post<JournalEntry>(
    API_ENDPOINT.journals.list,
    payload,
  );

  return response.data;
}

export async function listJournals(params: JournalListParams = {}) {
  const response = await apiClient.get<JournalListResponse>(
    API_ENDPOINT.journals.list,
    { params },
  );

  return response.data;
}

export async function getJournal(id: number) {
  const response = await apiClient.get<JournalEntry>(
    buildEndpoint(API_ENDPOINT.journals.detail, { id }),
  );

  return response.data;
}

export async function deleteJournal(id: number) {
  await apiClient.delete(buildEndpoint(API_ENDPOINT.journals.detail, { id }));
}
