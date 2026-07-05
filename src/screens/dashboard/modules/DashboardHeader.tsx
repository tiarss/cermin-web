"use client";

import { useRouter } from "next/navigation";
import { clearApiAccessToken } from "@/services/api";
import type { DashboardMode } from "../constants";

type DashboardHeaderProps = {
  activeMode: DashboardMode | null;
  onSelectMode: (mode: DashboardMode) => void;
};

export function DashboardHeader({
  activeMode,
  onSelectMode,
}: DashboardHeaderProps) {
  const router = useRouter();

  function handleLogout() {
    clearApiAccessToken();
    router.replace("/login");
  }

  return (
    <header className="fixed left-1/2 top-5 z-40 w-[calc(100%-2rem)] max-w-3xl -translate-x-1/2">
      <nav className="flex min-h-20 items-center justify-between rounded-[2rem] border border-warm-border bg-warm-bg/95 px-5 shadow-[0_24px_70px_rgba(58,58,46,0.16)] backdrop-blur-xl md:px-8">
        <span className="font-serif text-3xl font-semibold italic text-warm-accent">
          Cermin
        </span>

        <div className="hidden h-8 w-px bg-warm-border md:block" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onSelectMode("mirror")}
            aria-label="Cerminkan"
            title="Cerminkan"
            className={`flex size-12 items-center justify-center rounded-full text-xl transition-all ${
              activeMode === "mirror"
                ? "bg-warm-accent text-warm-bg shadow-lg"
                : "text-warm-ink/45 hover:bg-warm-paper hover:text-warm-ink"
            }`}
          >
            ✧
          </button>
          <button
            type="button"
            aria-label="Jurnal"
            title="Jurnal"
            className="hidden size-11 items-center justify-center rounded-full text-xl text-warm-ink/40 transition-colors hover:bg-warm-paper hover:text-warm-ink sm:flex"
          >
            ◫
          </button>
          <button
            type="button"
            aria-label="Arsip"
            title="Arsip"
            className="hidden size-11 items-center justify-center rounded-full text-xl text-warm-ink/40 transition-colors hover:bg-warm-paper hover:text-warm-ink sm:flex"
          >
            ⊞
          </button>
          <button
            type="button"
            aria-label="Kirim"
            title="Kirim"
            className="hidden size-11 items-center justify-center rounded-full text-xl text-warm-ink/40 transition-colors hover:bg-warm-paper hover:text-warm-ink sm:flex"
          >
            ◇
          </button>
        </div>

        <div className="hidden h-8 w-px bg-warm-border md:block" />

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="Mode gelap"
            title="Mode gelap"
            className="flex size-11 items-center justify-center rounded-full text-lg text-warm-ink/70 transition-colors hover:bg-warm-paper hover:text-warm-ink"
          >
            ◐
          </button>
          <button
            type="button"
            onClick={handleLogout}
            aria-label="Keluar"
            title="Keluar"
            className="flex size-11 items-center justify-center rounded-full text-xl text-red-500 transition-colors hover:bg-red-50"
          >
            ↪
          </button>
        </div>
      </nav>
    </header>
  );
}
