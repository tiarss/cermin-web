"use client";

import { Button } from "@/components/ui/Button";
import { useStartOAuthMutation } from "@/services/auth";
import { oauthProviders } from "../constants";

export function OAuthButtons() {
  const startOAuthMutation = useStartOAuthMutation();

  return (
    <div className="grid gap-3">
      {oauthProviders.map((provider) => (
        <Button
          disabled={startOAuthMutation.isPending}
          key={provider.label}
          onClick={() => startOAuthMutation.mutate(provider.provider)}
          variant="oauth"
        >
          <span className="flex size-8 items-center justify-center rounded-full border border-warm-border bg-warm-paper font-serif text-lg font-semibold italic text-warm-ink">
            {provider.mark}
          </span>
          <span>{provider.label}</span>
        </Button>
      ))}
      {startOAuthMutation.error ? (
        <p className="text-sm leading-6 text-red-700">
          {startOAuthMutation.error.message}
        </p>
      ) : null}
    </div>
  );
}
