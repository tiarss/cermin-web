"use client";

import { dashboardModes, type DashboardMode } from "../constants";

type ModeChooserProps = {
  onSelectMode: (mode: DashboardMode) => void;
};

export function ModeChooser({ onSelectMode }: ModeChooserProps) {
  return (
    <section className="mx-auto w-full max-w-4xl pt-36 text-center md:pt-44">
      <h1 className="font-serif text-4xl font-semibold italic leading-tight text-warm-ink md:text-6xl">
        Hari ini kamu ingin melakukan apa?
      </h1>

      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {dashboardModes.map((mode) => (
          <button
            key={mode.id}
            type="button"
            onClick={() => onSelectMode(mode.id)}
            className="group min-h-80 rounded-[2rem] border border-warm-border bg-warm-paper/70 p-8 text-center shadow-[0_18px_55px_rgba(58,58,46,0.08)] transition-all hover:-translate-y-1 hover:border-warm-accent/35 hover:bg-warm-paper hover:shadow-[0_28px_75px_rgba(58,58,46,0.15)]"
          >
            <span className="mx-auto flex size-20 items-center justify-center rounded-full bg-warm-border/60 text-4xl text-warm-accent transition-colors group-hover:bg-warm-accent group-hover:text-warm-bg">
              {mode.icon}
            </span>
            <span className="mt-7 block font-serif text-3xl font-semibold italic text-warm-ink">
              {mode.label}
            </span>
            <span className="mx-auto mt-5 block max-w-xs text-base leading-7 text-warm-ink/60">
              {mode.description}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
