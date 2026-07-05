"use client";

import { useSessionCheckQuery } from "@/services/auth";

type SessionGateProps = {
  children: React.ReactNode;
};

export function SessionGate({ children }: SessionGateProps) {
  const sessionCheckQuery = useSessionCheckQuery();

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
    return null;
  }

  return children;
}
