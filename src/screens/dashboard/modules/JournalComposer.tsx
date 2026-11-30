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

type WritableMode = Extract<DashboardMode, "mirror" | "free_write">;

type JournalComposerProps = {
  mode: WritableMode;
  onBackToModes?: () => void;
  onChangeMode?: (mode: WritableMode) => void;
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

export function JournalComposer({
  mode,
  onBackToModes,
  onChangeMode,
}: JournalComposerProps) {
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
      <div className="mx-auto w-full max-w-3xl text-center">
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold uppercase tracking-[0.22em]">
          {onBackToModes ? (
            <button
              type="button"
              onClick={onBackToModes}
              className="text-warm-ink/55 transition-colors hover:text-warm-ink focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-4 focus:ring-offset-warm-bg"
            >
              ← Pilihan mode
            </button>
          ) : null}

          {onChangeMode ? (
            <div
              role="tablist"
              aria-label="Mode menulis"
              className="inline-flex items-center gap-5"
            >
              <button
                type="button"
                role="tab"
                aria-selected={!isFreeWrite}
                onClick={() => onChangeMode("mirror")}
                className={`border-b pb-1 transition-colors focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-4 focus:ring-offset-warm-bg ${
                  !isFreeWrite
                    ? "border-warm-ink text-warm-ink"
                    : "border-transparent text-warm-ink/50 hover:text-warm-ink/80"
                }`}
              >
                Cerminkan
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={isFreeWrite}
                onClick={() => onChangeMode("free_write")}
                className={`border-b pb-1 transition-colors focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-4 focus:ring-offset-warm-bg ${
                  isFreeWrite
                    ? "border-warm-ink text-warm-ink"
                    : "border-transparent text-warm-ink/50 hover:text-warm-ink/80"
                }`}
              >
                Simpan Jejak
              </button>
            </div>
          ) : (
            <p className="text-warm-accent/80">{copy.eyebrow}</p>
          )}
        </div>

        <h1 className="mt-5 font-serif text-3xl font-semibold italic leading-tight text-warm-ink/90 md:text-4xl">
          {copy.title}
        </h1>
      </div>

      <form
        className="mx-auto mt-9 w-full max-w-3xl rounded-[2rem] border border-warm-border bg-warm-paper/70 p-7 shadow-[0_22px_70px_rgba(58,58,46,0.09)] transition-all duration-500 md:rounded-[2.5rem] md:p-10"
        onSubmit={handleSubmit}
        noValidate
      >
        <textarea
          id="journal-content"
          maxLength={20000}
          onChange={(event) => setContent(event.target.value)}
          placeholder="Hari ini aku merasa..."
          value={content}
          className="min-h-[16rem] w-full resize-none bg-transparent font-serif text-xl font-normal italic leading-[1.75] text-warm-ink outline-none placeholder:text-warm-ink/40 md:min-h-[19rem] md:text-2xl"
          aria-label="Isi jurnal"
        />

        {isFreeWrite ? (
          <fieldset className="mb-6 border-t border-warm-border pt-5">
            <legend className="text-xs font-semibold uppercase tracking-[0.22em] text-warm-accent">
              Rasa yang paling dekat
            </legend>
            <div className="mt-3.5 flex flex-wrap gap-2">
              {journalEmotionOptions.map((emotion) => {
                const isSelected = selectedEmotion === emotion;

                return (
                  <button
                    key={emotion}
                    type="button"
                    onClick={() => setSelectedEmotion(emotion)}
                    className={`min-h-10 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-2 focus:ring-offset-warm-paper ${
                      isSelected
                        ? "border-warm-ink bg-warm-ink text-warm-bg"
                        : "border-warm-border bg-warm-bg/80 text-warm-ink/75 hover:border-warm-accent/50 hover:text-warm-ink"
                    }`}
                    aria-pressed={isSelected}
                  >
                    {emotion}
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs leading-6 text-warm-ink/60">
              Cermin hanya menyimpan penanda rasa ini. Tidak ada pantulan AI
              untuk mode Simpan Jejak.
            </p>
          </fieldset>
        ) : null}

        <div className="border-t border-warm-border pt-6">
          {createJournalMutation.error ? (
            <p className="mb-5 text-sm leading-6 text-[#a63d33]">
              {createJournalMutation.error.message}
            </p>
          ) : null}

          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-warm-ink/55">
                {trimmedContent.length.toLocaleString("id-ID")} /{" "}
                {MIN_CONTENT_LENGTH} karakter
              </p>
              <p className="mt-2 font-serif text-sm italic leading-6 text-warm-ink/65">
                {remainingCharacters > 0
                  ? isFreeWrite
                    ? "Lanjutkan sedikit lagi untuk menyimpan..."
                    : copy.helperWaiting
                  : isFreeWrite && !selectedEmotion
                    ? copy.helperWaiting
                    : copy.helperReady}
              </p>
            </div>

            <button
              type="submit"
              disabled={!canSubmit}
              className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-warm-ink px-8 py-4 text-xs font-bold uppercase tracking-[0.22em] text-warm-bg shadow-[0_16px_38px_rgba(58,58,46,0.18)] transition-all hover:-translate-y-0.5 hover:bg-warm-accent focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-2 focus:ring-offset-warm-paper disabled:translate-y-0 disabled:border disabled:border-warm-border disabled:bg-warm-bg/90 disabled:text-warm-ink/45 disabled:shadow-none md:w-auto"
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
