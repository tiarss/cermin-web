"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSessionCheckQuery } from "@/services/auth";

type SessionGateProps = {
  children: React.ReactNode;
};

export function SessionGate({ children }: SessionGateProps) {
  const router = useRouter();
  const sessionCheckQuery = useSessionCheckQuery();

  useEffect(() => {
    if (sessionCheckQuery.error?.statusCode === 401) {
      router.replace("/login");
    }
  }, [router, sessionCheckQuery.error?.statusCode]);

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
