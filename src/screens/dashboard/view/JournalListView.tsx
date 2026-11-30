"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import { useJournalsQuery } from "@/services/journal";
import { DashboardHeader } from "../modules/DashboardHeader";
import { SessionGate } from "../modules/SessionGate";

function formatJournalDate(value: string) {
  return new Intl.DateTimeFormat("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(value));
}

export function JournalListView() {
  const router = useRouter();
  const [openingJournalId, setOpeningJournalId] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const journalsQuery = useJournalsQuery({
    page: 1,
    page_size: 10,
  });
  const journals = useMemo(
    () => journalsQuery.data?.data ?? [],
    [journalsQuery.data?.data],
  );
  const filteredJournals = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase();

    if (!normalizedSearch) {
      return journals;
    }

    return journals.filter((journal) => {
      const emotion =
        journal.dominant_emotion ?? journal.reflection?.dominant_emotion;
      const searchableText = [
        journal.title,
        journal.content,
        emotion,
        journal.mode === "free_write" ? "Simpan Jejak" : null,
        formatJournalDate(journal.created_at),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      return searchableText.includes(normalizedSearch);
    });
  }, [journals, searchTerm]);

  function openJournal(journalId: number) {
    if (openingJournalId !== null) {
      return;
    }

    setOpeningJournalId(journalId);
    window.setTimeout(() => {
      router.push(`/dashboard/journals/${journalId}`);
    }, 430);
  }

  return (
    <SessionGate>
      <main className="min-h-screen bg-warm-bg px-5 pb-32 text-warm-ink sm:px-6 md:px-8 md:pb-24">
        <DashboardHeader activeItem="journals" />

        <section className="mx-auto w-full max-w-5xl pt-32 md:pt-40">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <h1 className="font-serif text-5xl font-semibold leading-tight md:text-6xl">
                Perjalanan
              </h1>
              <p className="mt-3 font-serif text-lg italic text-warm-ink/65">
                Kenangan yang tersimpan dalam sepucuk surat...
              </p>
            </div>

            {journals.length ? (
              <label className="flex min-h-12 w-full items-center gap-3 rounded-2xl border border-warm-border bg-warm-paper/65 px-4 text-warm-ink/60 shadow-[0_10px_28px_rgba(58,58,46,0.06)] transition-all focus-within:border-warm-accent/50 focus-within:bg-warm-paper md:max-w-xs">
                <Search className="size-4 shrink-0" aria-hidden="true" />
                <input
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Cari dalam surat..."
                  className="min-w-0 flex-1 bg-transparent py-2 text-sm text-warm-ink outline-none placeholder:text-warm-ink/55"
                />
              </label>
            ) : null}
          </div>

          {journalsQuery.isPending ? (
            <div className="mt-20 flex justify-center">
              <div className="relative size-20 rounded-full border border-warm-border bg-warm-paper/80 shadow-[0_24px_80px_rgba(58,58,46,0.18)]">
                <div className="absolute inset-4 animate-spin rounded-full border-2 border-warm-accent/30 border-t-warm-accent" />
                <div className="absolute inset-0 flex items-center justify-center font-serif text-2xl italic text-warm-accent">
                  C
                </div>
              </div>
            </div>
          ) : null}

          {journalsQuery.error ? (
            <p className="mx-auto mt-12 max-w-xl text-center text-sm leading-6 text-red-700">
              {journalsQuery.error.message}
            </p>
          ) : null}

          {journals.length === 0 && !journalsQuery.isPending ? (
            <div className="mx-auto mt-16 max-w-xl rounded-[2rem] border border-warm-border bg-warm-paper/60 p-8 text-center">
              <p className="font-serif text-3xl font-semibold italic">
                Belum ada jurnal.
              </p>
              <p className="mt-4 leading-7 text-warm-ink/60">
                Mulai tulis satu cerita kecil, nanti pantulannya tersimpan di
                sini.
              </p>
              <button
                type="button"
                onClick={() => router.push("/dashboard?mode=mirror")}
                className="mt-7 min-h-12 rounded-full bg-warm-ink px-8 text-sm font-semibold text-warm-bg"
              >
                Tulis Jurnal
              </button>
            </div>
          ) : null}

          {journals.length && filteredJournals.length === 0 ? (
            <div className="mx-auto mt-16 max-w-xl text-center">
              <p className="font-serif text-3xl font-semibold italic">
                Suratnya belum ketemu.
              </p>
              <p className="mt-4 leading-7 text-warm-ink/55">
                Coba cari dengan kata lain dari isi, tanggal, atau emosinya.
              </p>
            </div>
          ) : null}

          {filteredJournals.length ? (
            <div className="mt-16 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {filteredJournals.map((journal, index) => {
                const emotion =
                  journal.dominant_emotion ?? journal.reflection?.dominant_emotion;

                return (
                  <button
                    key={journal.id}
                    type="button"
                    onClick={() => openJournal(journal.id)}
                    className="letter-envelope group"
                    data-opening={
                      openingJournalId === journal.id ? "true" : undefined
                    }
                    style={
                      {
                        "--letter-tilt": `${index % 2 === 0 ? -1.4 : 1.4}deg`,
                      } as CSSProperties
                    }
                  >
                    <span className="letter-envelope__back" aria-hidden="true" />
                    <span className="letter-envelope__side letter-envelope__side--left" aria-hidden="true" />
                    <span className="letter-envelope__side letter-envelope__side--right" aria-hidden="true" />
                    <span className="letter-envelope__bottom" aria-hidden="true" />
                    <span className="letter-envelope__flap" aria-hidden="true" />
                    <span className="letter-envelope__paper" aria-hidden="true" />
                    <div className="letter-envelope__content">
                      <p className="font-serif text-sm italic text-warm-ink/60">
                        {formatJournalDate(journal.created_at)}
                      </p>
                      <p className="mt-4 line-clamp-3 font-serif text-lg font-medium italic leading-7 text-warm-ink/85">
                        &quot;{journal.title || journal.content}&quot;
                      </p>
                      <div className="mt-6 flex items-end justify-between gap-4">
                        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-warm-accent/80">
                          {emotion ??
                            (journal.mode === "free_write"
                              ? "Simpan Jejak"
                              : "Jurnal")}
                        </span>
                        <span className="wax-seal letter-envelope__seal" />
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          ) : null}
        </section>
      </main>
    </SessionGate>
  );
}
