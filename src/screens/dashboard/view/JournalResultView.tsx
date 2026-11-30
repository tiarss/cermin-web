"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import type { JournalEntry, ReflectionEmotionScore } from "@/services/journal";
import { useJournalQuery } from "@/services/journal";
import { DashboardHeader } from "../modules/DashboardHeader";
import { SessionGate } from "../modules/SessionGate";

type JournalResultViewProps = {
  journalId: number;
};

function formatJournalDate(value?: string) {
  const date = value ? new Date(value) : new Date();

  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

const emotionStyles = {
  Senang: {
    color: "#f8c85f",
    soft: "rgba(248, 200, 95, 0.2)",
    position: { left: "48%", top: "20%" },
  },
  Sedih: {
    color: "#6f91c8",
    soft: "rgba(111, 145, 200, 0.18)",
    position: { left: "31%", top: "47%" },
  },
  Marah: {
    color: "#d86c5b",
    soft: "rgba(216, 108, 91, 0.18)",
    position: { left: "66%", top: "47%" },
  },
  Cemas: {
    color: "#f0a74e",
    soft: "rgba(240, 167, 78, 0.18)",
    position: { left: "48%", top: "52%" },
  },
  Tenang: {
    color: "#5fbf9a",
    soft: "rgba(95, 191, 154, 0.18)",
    position: { left: "33%", top: "25%" },
  },
  Lelah: {
    color: "#9f8bbd",
    soft: "rgba(159, 139, 189, 0.18)",
    position: { left: "64%", top: "25%" },
  },
  Harapan: {
    color: "#79b96f",
    soft: "rgba(121, 185, 111, 0.18)",
    position: { left: "48%", top: "74%" },
  },
  Kecewa: {
    color: "#8d86a8",
    soft: "rgba(141, 134, 168, 0.18)",
    position: { left: "28%", top: "68%" },
  },
  Malu: {
    color: "#d78ca0",
    soft: "rgba(215, 140, 160, 0.18)",
    position: { left: "24%", top: "36%" },
  },
  Bersalah: {
    color: "#b88368",
    soft: "rgba(184, 131, 104, 0.18)",
    position: { left: "72%", top: "38%" },
  },
  Kesepian: {
    color: "#7297a8",
    soft: "rgba(114, 151, 168, 0.18)",
    position: { left: "36%", top: "76%" },
  },
  Bingung: {
    color: "#b0a164",
    soft: "rgba(176, 161, 100, 0.18)",
    position: { left: "58%", top: "62%" },
  },
  Hampa: {
    color: "#8f9890",
    soft: "rgba(143, 152, 144, 0.18)",
    position: { left: "22%", top: "56%" },
  },
  Stres: {
    color: "#c37b51",
    soft: "rgba(195, 123, 81, 0.18)",
    position: { left: "76%", top: "58%" },
  },
  Syukur: {
    color: "#68a77f",
    soft: "rgba(104, 167, 127, 0.18)",
    position: { left: "58%", top: "18%" },
  },
  Lainnya: {
    color: "#a89f8d",
    soft: "rgba(168, 159, 141, 0.18)",
    position: { left: "70%", top: "72%" },
  },
} satisfies Record<
  ReflectionEmotionScore["label"],
  {
    color: string;
    soft: string;
    position: { left: string; top: string };
  }
>;

function getVisibleEmotions(scores?: ReflectionEmotionScore[]) {
  return (scores ?? [])
    .filter((emotion) => emotion.percentage > 0)
    .sort((firstEmotion, secondEmotion) => secondEmotion.percentage - firstEmotion.percentage)
    .slice(0, 5);
}

function EmotionFlower({ emotions }: { emotions: ReflectionEmotionScore[] }) {
  const dominantEmotion = emotions[0] ?? null;
  const petals = Array.from({ length: 8 }, (_, petalIndex) => ({
    emotion: emotions[petalIndex % emotions.length],
    angle: petalIndex * 45,
  })).filter((petal) => petal.emotion);

  return (
    <div className="flex min-h-72 flex-col items-center justify-center">
      {emotions.length ? (
        <div
          className="emotion-flower"
          aria-label={`Komposisi emosi: ${emotions
            .map(
              (emotion) =>
                `${emotion.label} ${Math.round(emotion.percentage)} persen`,
            )
            .join(", ")}`}
          role="img"
        >
          <div className="emotion-flower__petals">
            {petals.map(({ emotion, angle }, index) => {
              const style = emotionStyles[emotion.label];
              const percentage = Math.min(Math.max(emotion.percentage, 12), 100);

              return (
                <span
                  key={`${emotion.label}-${angle}`}
                  className="emotion-flower__petal"
                  style={
                    {
                      "--petal-angle": `${angle}deg`,
                      "--petal-color": style.color,
                      "--petal-soft": style.soft,
                      "--petal-length": `${76 + percentage * 0.34}px`,
                      "--petal-width": `${34 + percentage * 0.12}px`,
                      "--petal-delay": `${index * -0.45}s`,
                    } as CSSProperties
                  }
                >
                  <span className="sr-only">
                    {emotion.label} {Math.round(emotion.percentage)}%
                  </span>
                </span>
              );
            })}
          </div>
          <span
            className="emotion-flower__center"
            style={
              {
                "--bubble-color": emotionStyles[dominantEmotion.label].color,
              } as CSSProperties
            }
          />
        </div>
      ) : (
        <div className="emotion-flower" aria-hidden="true">
          <span className="emotion-flower__empty" />
        </div>
      )}

      <div className="mt-6 flex flex-wrap justify-center gap-x-5 gap-y-2">
        {emotions.length ? (
          emotions.map((emotion) => {
            const style = emotionStyles[emotion.label];

            return (
              <span
                key={emotion.label}
                className="inline-flex items-baseline gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-warm-ink/70"
              >
                <span
                  className="size-2 self-center rounded-full"
                  style={{ backgroundColor: style.color }}
                  aria-hidden="true"
                />
                {emotion.label}
                <span className="font-serif text-base font-normal italic tracking-normal text-warm-ink/85">
                  {Math.round(emotion.percentage)}%
                </span>
              </span>
            );
          })
        ) : (
          <span className="font-serif text-base italic text-warm-ink/60">
            Belum ada penanda emosi
          </span>
        )}
      </div>
    </div>
  );
}

function ResultContent({ journal }: { journal: JournalEntry }) {
  const reflection = journal.reflection;
  const isFreeWrite = journal.mode === "free_write";
  const displayEmotion =
    journal.dominant_emotion ?? reflection?.dominant_emotion ?? null;
  const summaries = reflection?.summaries ?? [];
  const emotions = getVisibleEmotions(reflection?.emotion_scores);

  return (
    <div className="mx-auto w-full max-w-4xl pt-32 md:pt-40">
      <div className="mb-8 flex justify-center md:justify-start">
        <Link
          href="/dashboard/journals"
          className="inline-flex min-h-10 items-center text-xs font-semibold uppercase tracking-[0.2em] text-warm-ink/60 transition-colors hover:text-warm-ink focus:outline-none focus:ring-2 focus:ring-warm-accent focus:ring-offset-4 focus:ring-offset-warm-bg"
        >
          ← Perjalanan
        </Link>
      </div>

      <div className="hero-reveal text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.34em] text-warm-accent/80">
          {isFreeWrite ? "Jejak tersimpan" : "Pantulan saat ini"}
        </p>
        <p className="mt-3 font-serif text-2xl italic text-warm-ink/75">
          {formatJournalDate(journal.created_at)}
        </p>
      </div>

      <section className="open-letter-reveal mt-12 md:mt-16">
        <div className="journal-lined-paper py-8 pl-16 pr-7 md:py-11 md:pl-20 md:pr-14">
          <div className="relative z-10">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-accent/80">
              Tulisanmu
            </p>
            <p className="mt-6 whitespace-pre-wrap font-serif text-xl font-normal italic leading-[2.35rem] text-warm-ink/90 md:text-[1.45rem]">
              {journal.content || "Belum ada tulisan yang tersimpan."}
            </p>
          </div>
        </div>
      </section>

      {isFreeWrite ? (
        <>
          <section className="open-letter-reveal mt-12 rounded-[2rem] border border-warm-border bg-warm-paper/75 p-8 shadow-[0_22px_64px_rgba(58,58,46,0.09)] md:mt-16 md:rounded-[2.5rem] md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-accent/80">
              Simpan Jejak
            </p>
            <p className="mt-5 font-serif text-3xl font-semibold italic leading-[1.5] text-warm-ink md:text-4xl">
              Tulisan ini tersimpan apa adanya di Cerminmu.
            </p>
            <p className="mt-4 max-w-2xl leading-7 text-warm-ink/70">
              Tidak ada pantulan AI untuk jejak ini. Kamu tetap bisa membukanya
              kembali kapan saja sebagai bagian dari perjalananmu.
            </p>
          </section>

          <section className="mt-8 rounded-[1.75rem] border border-warm-border bg-warm-bg/80 px-6 py-5 text-sm leading-6 text-warm-ink/70">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-warm-accent/80">
              Rasa yang kamu tandai
            </span>
            <span className="ml-3 font-serif text-xl font-semibold italic text-warm-ink">
              {displayEmotion ?? "Belum ditandai"}
            </span>
          </section>

          <div className="mt-12 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-ink/55">
              Jejak ini telah tersimpan dengan aman dalam cerminmu.
            </p>
            <Link
              href="/dashboard/journals"
              className="mt-6 inline-flex min-h-14 items-center justify-center rounded-full bg-warm-ink px-10 text-xs font-bold uppercase tracking-[0.2em] text-warm-bg shadow-[0_18px_45px_rgba(58,58,46,0.18)] transition-all hover:-translate-y-0.5 hover:bg-warm-accent"
            >
              Lihat riwayat jurnal
            </Link>
          </div>
        </>
      ) : (
        <>
          <section className="open-letter-reveal mt-12 rounded-[2rem] border border-warm-border bg-warm-paper/75 p-8 shadow-[0_22px_64px_rgba(58,58,46,0.09)] md:mt-16 md:rounded-[2.5rem] md:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-accent/80">
              Pantulan untukmu
            </p>
            <p className="mt-5 font-serif text-2xl font-medium italic leading-[1.6] text-warm-ink md:text-[2rem]">
              “{reflection?.validation ?? "Cermin sudah menyimpan ceritamu."}”
            </p>
          </section>

          <div className="mt-10 grid gap-8 md:mt-12 md:grid-cols-2">
            <section className="rounded-[2rem] border border-warm-border bg-warm-paper/65 p-8 shadow-[0_16px_48px_rgba(58,58,46,0.07)] md:rounded-[2.5rem] md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-accent/80">
                Benang merah pikiranmu
              </p>
              {summaries.length ? (
                <ul className="mt-6 space-y-4 text-base leading-7 text-warm-ink/80">
                  {summaries.map((summary) => (
                    <li
                      key={`${summary.position}-${summary.summary_text}`}
                      className="flex gap-3"
                    >
                      <span
                        className="mt-0.5 shrink-0 font-serif text-warm-accent/70"
                        aria-hidden="true"
                      >
                        —
                      </span>
                      <span>{summary.summary_text}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-6 text-base leading-7 text-warm-ink/65">
                  Belum ada intisari yang tersedia dari pantulan ini.
                </p>
              )}
            </section>

            <section className="rounded-[2rem] border border-warm-border bg-warm-paper/65 p-8 text-center shadow-[0_16px_48px_rgba(58,58,46,0.07)] md:rounded-[2.5rem] md:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-accent/80">
                Rasa yang hadir
              </p>
              <EmotionFlower emotions={emotions} />
            </section>
          </div>

          <section className="mt-10 rounded-[2rem] bg-warm-accent px-8 py-10 text-warm-bg shadow-[0_22px_64px_rgba(58,58,46,0.2)] md:mt-12 md:rounded-[2.5rem] md:px-12 md:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-bg/75">
              Pertanyaan untuk bercermin
            </p>
            <p className="mt-5 font-serif text-2xl font-medium italic leading-[1.5] text-warm-bg md:text-[2rem]">
              “
              {reflection?.growth_prompt ??
                "Apa satu hal kecil yang bisa kamu rawat dari perasaan ini hari ini?"}
              ”
            </p>
          </section>

          <section className="mx-auto mt-12 max-w-3xl rounded-2xl border border-warm-border bg-warm-bg/80 px-6 py-4 text-center font-serif text-sm italic leading-6 text-warm-ink/60">
            Pantulan ini dihasilkan oleh kecerdasan buatan (AI) berdasarkan
            ceritamu. Mungkin saja terdapat ketidakakuratan atau perbedaan
            interpretasi emosi. Cermin ini bukanlah pengganti dari bantuan
            profesional atau psikologis.
          </section>

          <div className="mt-10 text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-warm-ink/55">
              Jejak ini telah tersimpan dengan aman dalam cerminmu.
            </p>
            <Link
              href="/dashboard/journals"
              className="mt-6 inline-flex min-h-14 items-center justify-center rounded-full bg-warm-ink px-10 text-xs font-bold uppercase tracking-[0.2em] text-warm-bg shadow-[0_18px_45px_rgba(58,58,46,0.18)] transition-all hover:-translate-y-0.5 hover:bg-warm-accent"
            >
              Lihat riwayat jurnal
            </Link>
          </div>
        </>
      )}
    </div>
  );
}

export function JournalResultView({ journalId }: JournalResultViewProps) {
  const router = useRouter();
  const journalQuery = useJournalQuery(journalId);

  return (
    <SessionGate>
      <main className="min-h-screen bg-warm-bg px-5 pb-32 text-warm-ink sm:px-6 md:px-8 md:pb-24">
        <DashboardHeader
          onWriteJournal={() => router.push("/dashboard?mode=mirror")}
        />

        {journalQuery.isPending ? (
          <div className="flex min-h-screen items-center justify-center">
            <div className="relative size-24 rounded-full border border-warm-border bg-warm-paper/80 shadow-[0_24px_80px_rgba(58,58,46,0.18)]">
              <div className="absolute inset-4 animate-spin rounded-full border-2 border-warm-accent/30 border-t-warm-accent" />
              <div className="absolute inset-0 flex items-center justify-center font-serif text-3xl italic text-warm-accent">
                C
              </div>
            </div>
          </div>
        ) : null}

        {journalQuery.error ? (
          <div className="mx-auto flex min-h-screen max-w-lg flex-col items-center justify-center text-center">
            <h1 className="font-serif text-4xl font-semibold italic">
              Pantulan belum bisa dibuka.
            </h1>
            <p className="mt-5 leading-7 text-warm-ink/60">
              {journalQuery.error.message}
            </p>
            <button
              type="button"
              onClick={() => router.push("/dashboard")}
              className="mt-8 min-h-12 rounded-full bg-warm-ink px-8 text-sm font-semibold text-warm-bg"
            >
              Kembali
            </button>
          </div>
        ) : null}

        {journalQuery.data ? <ResultContent journal={journalQuery.data} /> : null}
      </main>
    </SessionGate>
  );
}
