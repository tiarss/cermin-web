"use client";

import type { FormEvent } from "react";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { TextField } from "@/components/ui/TextField";
import { useUpdateProfileMutation } from "@/services/auth";

type NicknameModalProps = {
  defaultValue?: string;
  onCompleted: () => void;
};

export function NicknameModal({
  defaultValue = "",
  onCompleted,
}: NicknameModalProps) {
  const updateProfileMutation = useUpdateProfileMutation();

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const nickname = String(formData.get("nickname") ?? "").trim();

    if (!nickname) {
      return;
    }

    updateProfileMutation.mutate(
      { nickname },
      {
        onSuccess: onCompleted,
      },
    );
  }

  return (
    <div
      aria-labelledby="nickname-modal-title"
      aria-modal="true"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-warm-ink/35 px-5 py-8 backdrop-blur-md"
      role="dialog"
    >
      <div className="w-full max-w-md rounded-[2rem] border border-warm-border bg-warm-bg p-6 text-warm-ink shadow-[0_28px_90px_rgba(58,58,46,0.24)] sm:p-8">
        <div className="mb-6 flex size-12 items-center justify-center rounded-2xl bg-warm-paper text-warm-accent">
          <Sparkles className="size-5" aria-hidden="true" />
        </div>

        <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-ink/35">
          Satu sentuhan kecil
        </p>
        <h2
          id="nickname-modal-title"
          className="mt-3 font-serif text-3xl font-semibold italic leading-tight text-warm-ink"
        >
          Mau kami panggil apa?
        </h2>
        <p className="mt-4 leading-7 text-warm-ink/65">
          Pilih nama panggilan yang terasa nyaman. Cermin akan memakainya agar
          refleksimu terasa lebih dekat dan personal.
        </p>

        <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
          <TextField
            autoFocus
            defaultValue={defaultValue}
            helperText="Boleh nama pendek, panggilan sehari-hari, atau nama yang ingin kamu pakai di sini."
            id="nickname"
            label="Nama panggilan"
            maxLength={50}
            name="nickname"
            placeholder="Misalnya, Budi"
            required
          />

          {updateProfileMutation.error ? (
            <p className="text-sm leading-6 text-red-700">
              {updateProfileMutation.error.message}
            </p>
          ) : null}

          <Button disabled={updateProfileMutation.isPending} type="submit">
            {updateProfileMutation.isPending
              ? "Menyimpan..."
              : "Simpan dan lanjut menulis"}
          </Button>
        </form>
      </div>
    </div>
  );
}
