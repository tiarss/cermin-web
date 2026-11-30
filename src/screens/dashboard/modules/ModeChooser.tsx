"use client";

import { Lock } from "lucide-react";
import { dashboardModes, type DashboardMode } from "../constants";

type ModeChooserProps = {
  onSelectMode: (mode: DashboardMode) => void;
};

export function ModeChooser({ onSelectMode }: ModeChooserProps) {
  return (
    <section className="mx-auto flex min-h-[calc(100vh-7rem)] w-full max-w-3xl flex-col justify-center pb-14 pt-28 text-center md:pt-32">
      <h1 className="font-serif text-4xl font-semibold italic leading-tight text-warm-ink md:text-5xl">
        Hari ini kamu ingin melakukan apa?
      </h1>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {dashboardModes.map((mode) => {
          const isLocked = "isLocked" in mode && mode.isLocked;

          return (
            <button
              key={mode.id}
              type="button"
              disabled={isLocked}
              onClick={() => onSelectMode(mode.id)}
              className={`group relative flex min-h-64 flex-col items-center justify-start rounded-[1.75rem] border border-warm-border bg-warm-paper/70 px-6 pb-7 pt-12 text-center shadow-[0_14px_45px_rgba(58,58,46,0.07)] transition-all md:px-7 md:pb-8 md:pt-14 ${
                isLocked
                  ? "cursor-not-allowed opacity-65"
                  : "hover:-translate-y-1 hover:border-warm-accent/35 hover:bg-warm-paper hover:shadow-[0_22px_60px_rgba(58,58,46,0.12)]"
              }`}
            >
              {isLocked ? (
                <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-warm-border bg-warm-bg/90 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-warm-ink/60">
                  <Lock className="size-3" aria-hidden="true" />
                  Segera hadir
                </span>
              ) : null}
              <span
                className={`mx-auto flex size-16 shrink-0 items-center justify-center rounded-full bg-warm-border/60 text-3xl text-warm-accent transition-colors ${
                  isLocked ? "" : "group-hover:bg-warm-accent group-hover:text-warm-bg"
                }`}
              >
                {mode.icon}
              </span>
              <span className="mt-6 block font-serif text-2xl font-semibold italic text-warm-ink">
                {mode.label}
              </span>
              <span className="mx-auto mt-3.5 block max-w-[17rem] text-sm leading-7 text-warm-ink/70">
                {mode.description}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
