"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  DEFAULT_OAUTH_ERROR_MESSAGE,
  oauthErrorMessages,
} from "../constants";

type AuthErrorSnackbarProps = {
  error?: string;
};

export function AuthErrorSnackbar({ error }: AuthErrorSnackbarProps) {
  const router = useRouter();

  useEffect(() => {
    if (!error) {
      return;
    }

    router.replace("/login", { scroll: false });
    toast.error(oauthErrorMessages[error] ?? DEFAULT_OAUTH_ERROR_MESSAGE);
  }, [error, router]);

  return null;
}
