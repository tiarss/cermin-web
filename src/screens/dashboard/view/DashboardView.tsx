"use client";

import { useState } from "react";
import type { DashboardMode } from "../constants";
import { DashboardHeader } from "../modules/DashboardHeader";
import { JournalComposer } from "../modules/JournalComposer";
import { ModeChooser } from "../modules/ModeChooser";
import { SessionGate } from "../modules/SessionGate";

type DashboardViewProps = {
  initialMode?: DashboardMode | null;
};

export function DashboardView({ initialMode = null }: DashboardViewProps) {
  const [activeMode, setActiveMode] = useState<DashboardMode | null>(
    initialMode,
  );

  return (
    <SessionGate>
      <main className="min-h-screen bg-warm-bg px-5 pb-28 text-warm-ink sm:px-6 md:px-8 md:pb-16">
        <DashboardHeader
          activeItem={
            activeMode === "mirror" || activeMode === "free_write"
              ? "write"
              : undefined
          }
          onLogoClick={() => setActiveMode(null)}
          onWriteJournal={() => setActiveMode("mirror")}
        />
        {activeMode === "mirror" || activeMode === "free_write" ? (
          <JournalComposer
            mode={activeMode}
            onChangeMode={setActiveMode}
            onBackToModes={() => setActiveMode(null)}
          />
        ) : (
          <ModeChooser onSelectMode={setActiveMode} />
        )}
      </main>
    </SessionGate>
  );
}
