"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { type AuthResponse, useRegisterMutation } from "@/services/auth";
import { AuthDivider } from "./AuthDivider";
import { NicknameModal } from "./NicknameModal";
import { OAuthButtons } from "./OAuthButtons";

export function RegisterForm() {
  const router = useRouter();
  const registerMutation = useRegisterMutation();
  const [pendingNicknameSetup, setPendingNicknameSetup] =
    useState<AuthResponse | null>(null);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    registerMutation.mutate(
      {
        name: String(formData.get("name") ?? ""),
        email: String(formData.get("email") ?? ""),
        password: String(formData.get("password") ?? ""),
      },
      {
        onSuccess: (response) => {
          if (!response.user.nickname?.trim()) {
            setPendingNicknameSetup(response);
            return;
          }

          router.replace("/dashboard");
        },
      },
    );
  }

  return (
    <div className="mt-8 space-y-6">
      {pendingNicknameSetup ? (
        <NicknameModal
          defaultValue={pendingNicknameSetup.user.name}
          onCompleted={() => router.replace("/dashboard")}
        />
      ) : null}

      <p className="leading-7 text-warm-ink/65">
        Buat ruang pribadi untuk mulai menulis, menerima pantulan lembut, dan
        menyimpan jejak emosi dari waktu ke waktu.
      </p>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <TextField
          id="register-name"
          label="Nama"
          maxLength={100}
          name="name"
          placeholder="Nama kamu"
          required
        />
        <TextField
          id="register-email"
          label="Email"
          maxLength={150}
          name="email"
          placeholder="nama@email.com"
          required
          type="email"
        />
        <TextField
          helperText="Gunakan minimal 8 karakter."
          id="register-password"
          label="Password"
          maxLength={72}
          minLength={8}
          name="password"
          placeholder="Buat password"
          required
          type="password"
        />

        {registerMutation.error ? (
          <p className="text-sm leading-6 text-red-700">
            {registerMutation.error.message}
          </p>
        ) : null}

        {registerMutation.data && !pendingNicknameSetup ? (
          <p className="text-sm leading-6 text-warm-ink/65">
            Akun berhasil dibuat untuk {registerMutation.data.user.name}.
          </p>
        ) : null}

        <Button disabled={registerMutation.isPending} type="submit">
          {registerMutation.isPending ? "Membuat akun..." : "Buat akun"}
        </Button>
      </form>

      <AuthDivider />
      <OAuthButtons />
    </div>
  );
}
