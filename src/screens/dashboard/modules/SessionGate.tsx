"use client";

import { useEffect, useRef } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { logout, useSessionCheckQuery } from "@/services/auth";

type SessionGateProps = {
  children: React.ReactNode;
};

export function SessionGate({ children }: SessionGateProps) {
  const queryClient = useQueryClient();
  const sessionCheckQuery = useSessionCheckQuery();
  const isRedirectingRef = useRef(false);

  useEffect(() => {
    if (
      sessionCheckQuery.error?.statusCode !== 401 ||
      isRedirectingRef.current
    ) {
      return;
    }

    isRedirectingRef.current = true;

    void (async () => {
      try {
        await logout();
      } catch {
        // Proceed to login even if cookie cleanup fails.
      } finally {
        queryClient.removeQueries({ queryKey: ["auth", "session"] });
        window.location.replace("/login");
      }
    })();
  }, [queryClient, sessionCheckQuery.error?.statusCode]);

  if (sessionCheckQuery.error?.statusCode === 401) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm-bg px-5 text-warm-ink">
        <p className="text-sm font-semibold text-warm-ink/60">
          Mengarahkan ke login...
        </p>
      </main>
    );
  }

  if (sessionCheckQuery.isPending) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm-bg px-5 text-warm-ink">
        <p className="text-sm font-semibold text-warm-ink/60">
          Memeriksa sesi...
        </p>
      </main>
    );
  }

  if (sessionCheckQuery.error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-warm-bg px-5 text-warm-ink">
        <p className="text-sm font-semibold text-red-700">
          {sessionCheckQuery.error.message}
        </p>
      </main>
    );
  }

  return children;
}
