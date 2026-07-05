import Link from "next/link";
import { SessionGate } from "../modules/SessionGate";

export function DashboardView() {
  return (
    <SessionGate>
      <main className="min-h-screen bg-warm-bg px-5 py-8 text-warm-ink sm:px-6 md:px-8">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-5xl flex-col justify-center">
          <Link
            href="/"
            className="inline-flex w-fit items-center gap-3 text-warm-ink transition-colors hover:text-warm-accent"
            aria-label="Kembali ke Cermin"
          >
            <span className="flex size-11 items-center justify-center rounded-full bg-warm-ink font-serif text-xl font-semibold italic text-warm-bg">
              C
            </span>
            <span className="font-serif text-3xl font-semibold italic">
              Cermin
            </span>
          </Link>

          <section className="mt-14 max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
              Dashboard
            </p>
            <h1 className="mt-5 font-serif text-5xl font-semibold italic leading-tight md:text-6xl">
              Selamat datang kembali.
            </h1>
            <p className="mt-6 text-lg leading-8 text-warm-ink/65">
              Login berhasil. Ruang dashboard ini siap disambungkan ke data
              jurnal dan refleksi berikutnya.
            </p>
          </section>
        </div>
      </main>
    </SessionGate>
  );
}
