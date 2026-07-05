"use client";

import { useState } from "react";
import type { DashboardMode } from "../constants";
import { DashboardHeader } from "../modules/DashboardHeader";
import { JournalComposer } from "../modules/JournalComposer";
import { ModeChooser } from "../modules/ModeChooser";
import { SessionGate } from "../modules/SessionGate";

export function DashboardView() {
  const [activeMode, setActiveMode] = useState<DashboardMode | null>(null);

  return (
    <SessionGate>
      <main className="min-h-screen bg-warm-bg px-5 pb-16 text-warm-ink sm:px-6 md:px-8">
        <DashboardHeader
          activeMode={activeMode}
          onSelectMode={setActiveMode}
        />
        {activeMode === "mirror" ? (
          <JournalComposer />
        ) : (
          <ModeChooser onSelectMode={setActiveMode} />
        )}
      </main>
    </SessionGate>
  );
}
