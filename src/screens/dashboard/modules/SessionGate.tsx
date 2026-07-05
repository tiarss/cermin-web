"use client";

import { useEffect, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { hasApiAccessToken } from "@/services/api";
import { useSessionCheckQuery } from "@/services/auth";

type SessionGateProps = {
  children: React.ReactNode;
};

export function SessionGate({ children }: SessionGateProps) {
  const router = useRouter();
  const hasToken = useSyncExternalStore(
    () => () => undefined,
    hasApiAccessToken,
    () => false,
  );
  const sessionCheckQuery = useSessionCheckQuery(hasToken === true);

  useEffect(() => {
    if (!hasToken || sessionCheckQuery.error?.statusCode === 401) {
      router.replace("/login");
    }
  }, [hasToken, router, sessionCheckQuery.error?.statusCode]);

  if (!hasToken || sessionCheckQuery.error?.statusCode === 401) {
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
