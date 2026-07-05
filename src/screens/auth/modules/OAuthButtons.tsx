"use client";

import Image from "next/image";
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
          <span className="flex size-8 shrink-0 items-center justify-center">
            <Image
              alt={provider.iconAlt}
              className="h-6 w-6 object-contain"
              height={24}
              src={provider.iconSrc}
              width={24}
            />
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
