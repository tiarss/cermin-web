"use client";

import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { useState, type ReactNode } from "react";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

type QueryProviderProps = {
  children: ReactNode;
};

type ToastMeta = {
  errorMessage?: string;
  loadingMessage?: string;
  successMessage?: string;
  toast?: boolean;
};

function isUnauthorizedError(error: unknown) {
  return (
    typeof error === "object" &&
    error !== null &&
    "statusCode" in error &&
    (error as { statusCode?: unknown }).statusCode === 401
  );
}

function getErrorMessage(error: unknown, fallback = "Terjadi kesalahan.") {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
}

function getToastMeta(meta: unknown): ToastMeta {
  if (!meta || typeof meta !== "object") {
    return {};
  }

  return meta as ToastMeta;
}

export function QueryProvider({ children }: QueryProviderProps) {
  const [queryClient] = useState(
    () => {
      const loadingToastIds = new WeakMap<object, string | number>();

      return new QueryClient({
        mutationCache: new MutationCache({
          onMutate: (_variables, mutation) => {
            const meta = getToastMeta(mutation.meta);

            if (meta.toast === false || !meta.loadingMessage) {
              return;
            }

            loadingToastIds.set(mutation, toast.loading(meta.loadingMessage));
          },
          onError: (error, _variables, _context, mutation) => {
            const meta = getToastMeta(mutation.meta);
            const toastId = loadingToastIds.get(mutation);

            if (meta.toast === false) {
              return;
            }

            toast.error(
              getErrorMessage(
                error,
                meta.errorMessage ?? "Permintaan belum berhasil diproses.",
              ),
              {
                id: toastId,
              },
            );
            loadingToastIds.delete(mutation);
          },
          onSuccess: (_data, _variables, _context, mutation) => {
            const meta = getToastMeta(mutation.meta);
            const toastId = loadingToastIds.get(mutation);

            if (meta.toast === false || !meta.successMessage) {
              return;
            }

            toast.success(meta.successMessage, {
              id: toastId,
            });
            loadingToastIds.delete(mutation);
          },
        }),
        queryCache: new QueryCache({
          onError: (error, query) => {
            const meta = getToastMeta(query.meta);

            if (meta.toast === false || isUnauthorizedError(error)) {
              return;
            }

            toast.error(
              getErrorMessage(
                error,
                meta.errorMessage ?? "Data belum berhasil dimuat.",
              ),
            );
          },
        }),
        defaultOptions: {
          queries: {
            retry: 1,
            refetchOnWindowFocus: false,
            staleTime: 1000 * 60,
          },
        },
      });
    },
  );

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <Toaster />
    </QueryClientProvider>
  );
}
