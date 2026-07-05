"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  DEFAULT_OAUTH_ERROR_MESSAGE,
  oauthErrorMessages,
} from "../constants";

type AuthErrorSnackbarProps = {
  error?: string;
};

export function AuthErrorSnackbar({ error }: AuthErrorSnackbarProps) {
  const router = useRouter();
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    if (!error) {
      return;
    }

    router.replace("/login", { scroll: false });

    const timeout = window.setTimeout(() => {
      setIsDismissed(true);
    }, 6000);

    return () => window.clearTimeout(timeout);
  }, [error, router]);

  if (!error || isDismissed) {
    return null;
  }

  return (
    <div
      role="alert"
      aria-live="polite"
      className="fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm leading-6 text-red-800 shadow-[0_20px_60px_rgba(58,58,46,0.18)]"
    >
      <div className="flex items-start justify-between gap-4">
        <p>{oauthErrorMessages[error] ?? DEFAULT_OAUTH_ERROR_MESSAGE}</p>
        <button
          type="button"
          onClick={() => setIsDismissed(true)}
          className="shrink-0 font-semibold text-red-900 transition-colors hover:text-red-700"
          aria-label="Tutup pesan error"
        >
          Tutup
        </button>
      </div>
    </div>
  );
}
