import { AxiosError } from "axios";
import type { ApiError, ApiErrorResponse } from "./type";

const DEFAULT_API_ERROR_MESSAGE = "Terjadi kesalahan. Silakan coba lagi.";

export function normalizeApiError(error: unknown): ApiError {
  if (error instanceof AxiosError) {
    const response = error.response?.data as ApiErrorResponse | undefined;

    return {
      message:
        response?.message ??
        response?.error ??
        error.message ??
        DEFAULT_API_ERROR_MESSAGE,
      statusCode: response?.statusCode ?? error.response?.status,
      errors: response?.errors,
    };
  }

  if (error instanceof Error) {
    return {
      message: error.message,
    };
  }

  return {
    message: DEFAULT_API_ERROR_MESSAGE,
  };
}
