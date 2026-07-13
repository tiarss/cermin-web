"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { JournalEmotion } from "@/services/journal";
import { useCreateJournalMutation } from "@/services/journal";
import {
  journalEmotionOptions,
  type DashboardMode,
} from "../constants";

const MIN_CONTENT_LENGTH = 50;

type JournalComposerProps = {
  mode: Extract<DashboardMode, "mirror" | "free_write">;
};

const composerCopy = {
  free_write: {
    eyebrow: "Simpan jejak hari ini",
    helperReady: "Jejak ini akan tersimpan tanpa pantulan AI.",
    helperWaiting: "Pilih satu rasa agar jejak ini punya penanda.",
    pending: "Menyimpan...",
    submit: "Simpan Jejak",
    title: "Apa yang ingin kamu simpan apa adanya?",
  },
  mirror: {
    eyebrow: "Bagikan ceritamu hari ini",
    helperReady: "Cermin mengingat perjalananmu",
    helperWaiting: "Lanjutkan sedikit lagi untuk bercermin...",
    pending: "Membaca...",
    submit: "Cerminkan",
    title: "Apa yang sedang mengisi ruang di hatimu?",
  },
} satisfies Record<
  JournalComposerProps["mode"],
  {
    eyebrow: string;
    helperReady: string;
    helperWaiting: string;
    pending: string;
    submit: string;
    title: string;
  }
>;

export function JournalComposer({ mode }: JournalComposerProps) {
  const router = useRouter();
  const [content, setContent] = useState("");
  const [selectedEmotion, setSelectedEmotion] = useState<JournalEmotion | null>(
    null,
  );
  const [isLeaving, setIsLeaving] = useState(false);
  const createJournalMutation = useCreateJournalMutation();
  const isFreeWrite = mode === "free_write";
  const copy = composerCopy[mode];
  const trimmedContent = content.trim();
  const remainingCharacters = Math.max(
    MIN_CONTENT_LENGTH - trimmedContent.length,
    0,
  );
  const canSubmit =
    trimmedContent.length >= MIN_CONTENT_LENGTH &&
    (!isFreeWrite || selectedEmotion !== null) &&
    !createJournalMutation.isPending;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!canSubmit) {
      return;
    }

    createJournalMutation.mutate(
      {
        content: trimmedContent,
        dominant_emotion: isFreeWrite ? selectedEmotion : null,
        is_crisis: false,
        mode: isFreeWrite ? "free_write" : "reflective",
        title: null,
      },
      {
        onSuccess: (journal) => {
          setIsLeaving(true);
          window.setTimeout(() => {
            router.push(`/dashboard/journals/${journal.id}`);
          }, 360);
        },
      },
    );
  }

  return (
    <section
      className={`mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-4xl flex-col justify-center pb-14 pt-28 transition-all duration-500 md:pt-32 ${
        isLeaving ? "translate-y-3 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="text-center">
        <p className="text-xs font-bold uppercase tracking-[0.5em] text-warm-ink/35">
          {copy.eyebrow}
        </p>
        <h1 className="mt-5 font-serif text-3xl font-semibold italic leading-tight text-warm-ink/55 md:text-4xl">
          {copy.title}
        </h1>
      </div>

      <form
        className="mx-auto mt-11 w-full max-w-3xl rounded-[2rem] border border-warm-border bg-warm-paper/55 p-7 shadow-[0_22px_70px_rgba(58,58,46,0.1)] transition-all duration-500 md:rounded-[2.5rem] md:p-10"
        onSubmit={handleSubmit}
        noValidate
      >
        <textarea
          id="journal-content"
          maxLength={20000}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Hari ini aku merasa..."
          value={content}
          className="min-h-[18rem] w-full resize-none bg-transparent font-serif text-2xl font-semibold italic leading-[1.45] text-warm-ink outline-none placeholder:text-warm-ink/25 md:min-h-[22rem] md:text-3xl"
          aria-label="Isi jurnal"
        />

        {isFreeWrite ? (
          <fieldset className="mb-7 border-t border-warm-border pt-6">
            <legend className="text-xs font-bold uppercase tracking-[0.28em] text-warm-ink/30">
              Rasa yang paling dekat
            </legend>
            <div className="mt-4 flex flex-wrap gap-2">
              {journalEmotionOptions.map((emotion) => {
                const isSelected = selectedEmotion === emotion;

                return (
                  <button
                    key={emotion}
                    type="button"
                    onClick={() => setSelectedEmotion(emotion)}
                    className={`min-h-10 rounded-full border px-4 text-sm font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-2 focus:ring-offset-warm-paper ${
                      isSelected
                        ? "border-warm-ink bg-warm-ink text-warm-bg"
                        : "border-warm-border bg-warm-bg/65 text-warm-ink/60 hover:border-warm-accent/40 hover:text-warm-ink"
                    }`}
                    aria-pressed={isSelected}
                  >
                    {emotion}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-sm leading-6 text-warm-ink/45">
              Cermin hanya menyimpan penanda rasa ini. Tidak ada pantulan AI
              untuk mode Simpan Jejak.
            </p>
          </fieldset>
        ) : null}

        <div className="border-t border-warm-border pt-6">
          {createJournalMutation.error ? (
            <p className="mb-5 text-sm leading-6 text-red-700">
              {createJournalMutation.error.message}
            </p>
          ) : null}

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-warm-ink/25">
                {trimmedContent.length.toLocaleString("id-ID")} /{" "}
                {MIN_CONTENT_LENGTH} karakter
              </p>
              <p className="mt-2 font-serif text-sm italic leading-6 text-warm-ink/45">
                {remainingCharacters > 0
                  ? "Lanjutkan sedikit lagi untuk menyimpan..."
                  : isFreeWrite && !selectedEmotion
                    ? copy.helperWaiting
                    : copy.helperReady}
              </p>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-warm-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-warm-bg shadow-[0_16px_38px_rgba(58,58,46,0.18)] transition-all hover:-translate-y-0.5 hover:bg-warm-accent disabled:translate-y-0 disabled:bg-warm-bg disabled:text-warm-ink/25 disabled:shadow-[0_12px_30px_rgba(58,58,46,0.08)] md:w-auto"
            >
              <span
                className={`text-xl ${
                  createJournalMutation.isPending ? "animate-spin" : ""
                }`}
              >
                ✧
              </span>
              <span>
                {createJournalMutation.isPending ? copy.pending : copy.submit}
              </span>
              {createJournalMutation.isPending ? (
                <span className="flex items-center gap-1">
                  <span className="size-1.5 animate-pulse rounded-full bg-current" />
                  <span className="size-1.5 animate-pulse rounded-full bg-current [animation-delay:120ms]" />
                  <span className="size-1.5 animate-pulse rounded-full bg-current [animation-delay:240ms]" />
                </span>
              ) : null}
            </button>
          </div>

          <p className="mt-5 font-serif text-sm italic text-warm-ink/45">
            ✧ {isFreeWrite ? "Jejakmu tersimpan di Cermin" : "Cermin mengingat perjalananmu"}
          </p>
        </div>

        {createJournalMutation.isPending ? (
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-30 bg-warm-bg/40 backdrop-blur-[2px]"
          >
            <div className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-warm-border bg-warm-paper/80 shadow-[0_24px_80px_rgba(58,58,46,0.18)]">
              <div className="absolute inset-4 animate-spin rounded-full border-2 border-warm-accent/30 border-t-warm-accent" />
              <div className="absolute inset-0 flex items-center justify-center font-serif text-3xl italic text-warm-accent">
                C
              </div>
            </div>
          </div>
        ) : null}
      </form>
    </section>
  );
}
