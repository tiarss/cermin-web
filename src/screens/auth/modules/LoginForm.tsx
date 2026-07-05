"use client";

import type { FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useLoginMutation } from "@/services/auth";
import { AuthDivider } from "./AuthDivider";
import { OAuthButtons } from "./OAuthButtons";

export function LoginForm() {
  const router = useRouter();
  const loginMutation = useLoginMutation();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    loginMutation.mutate(
      {
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      },
      {
        onSuccess: () => {
          router.replace("/dashboard");
        },
      },
    );
  }

  return (
    <div className="mt-8 space-y-6">
      <p className="leading-7 text-warm-ink/65">
        Masuk untuk melanjutkan jurnal, melihat arsip refleksi, dan menjaga
        percakapan dengan diri sendiri tetap tersimpan.
      </p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <TextField
          id="login-email"
          label="Email"
          name="email"
          placeholder="nama@email.com"
          required
          type="email"
        />
        <TextField
          id="login-password"
          label="Password"
          name="password"
          placeholder="Masukkan password"
          required
          type="password"
        />

        <div className="flex justify-end">
          <a
            href="#"
            className="text-sm font-semibold text-warm-accent transition-colors hover:text-warm-ink"
          >
            Lupa password?
          </a>
        </div>

        {loginMutation.error ? (
          <p className="text-sm leading-6 text-red-700">
            {loginMutation.error.message}
          </p>
        ) : null}

        {loginMutation.data ? (
          <p className="text-sm leading-6 text-warm-ink/65">
            Berhasil masuk sebagai {loginMutation.data.user.name}.
          </p>
        ) : null}

        <Button disabled={loginMutation.isPending} type="submit">
          {loginMutation.isPending ? "Memproses..." : "Masuk ke Cermin"}
        </Button>
      </form>

      <AuthDivider />
      <OAuthButtons />
    </div>
  );
}
