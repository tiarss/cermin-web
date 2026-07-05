"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Textarea } from "@/components/ui/Textarea";
import { useCreateJournalMutation } from "@/services/journal";

export function JournalComposer() {
  const [content, setContent] = useState("");
  const createJournalMutation = useCreateJournalMutation();
  const reflection = createJournalMutation.data?.reflection;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent) {
      return;
    }

    createJournalMutation.mutate({
      content: trimmedContent,
      is_crisis: false,
      title: null,
    });
  }

  return (
    <section className="mx-auto w-full max-w-3xl pt-32 md:pt-40">
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
          Cerminkan
        </p>
        <h1 className="mt-5 font-serif text-4xl font-semibold italic leading-tight text-warm-ink md:text-6xl">
          Tulis yang sedang terasa.
        </h1>
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-warm-ink/60">
          Cermin akan menyimpan catatanmu dan membuat pantulan lembut dari isi
          tulisanmu.
        </p>
      </div>

      <form className="mt-10 space-y-5" onSubmit={handleSubmit}>
        <Textarea
          id="journal-content"
          label="Isi jurnal"
          maxLength={20000}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Hari ini aku merasa..."
          required
          value={content}
        />

        {createJournalMutation.error ? (
          <p className="text-sm leading-6 text-red-700">
            {createJournalMutation.error.message}
          </p>
        ) : null}

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-warm-ink/45">
            {content.length.toLocaleString("id-ID")} / 20.000 karakter
          </p>
          <Button
            className="sm:w-auto"
            disabled={!content.trim() || createJournalMutation.isPending}
            type="submit"
          >
            {createJournalMutation.isPending
              ? "Mencerminkan..."
              : "Simpan dan cerminkan"}
          </Button>
        </div>
      </form>

      {reflection ? (
        <div className="mt-10 rounded-[2rem] border border-warm-border bg-warm-paper p-6 shadow-[0_18px_55px_rgba(58,58,46,0.08)] md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-warm-accent/70">
            Pantulan
          </p>
          {reflection.validation ? (
            <p className="mt-4 text-lg leading-8 text-warm-ink/75">
              {reflection.validation}
            </p>
          ) : null}
          {reflection.growth_prompt ? (
            <p className="mt-5 font-serif text-2xl font-semibold italic leading-8 text-warm-ink">
              {reflection.growth_prompt}
            </p>
          ) : null}
          {reflection.dominant_emotion ? (
            <p className="mt-5 text-sm font-semibold text-warm-accent">
              Emosi dominan: {reflection.dominant_emotion}
            </p>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}
