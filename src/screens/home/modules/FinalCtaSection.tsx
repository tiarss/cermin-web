import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function FinalCtaSection() {
  return (
    <section
      id="mulai"
      className="relative scroll-mt-28 overflow-hidden px-5 py-24 sm:px-6 md:px-8 md:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-10 -z-10 mx-auto h-72 max-w-4xl rounded-full bg-[radial-gradient(circle,rgba(250,199,117,0.24),transparent_68%)]"
        aria-hidden="true"
      />
      <div className="scroll-reveal mx-auto max-w-4xl text-center">
        <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
          Mulai dari satu kalimat
        </p>
        <h2 className="mt-4 font-serif text-5xl font-semibold italic leading-tight md:text-7xl">
          Siap melihat dirimu dengan lebih jujur?
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-warm-ink/65">
          Mulai dari satu kalimat di jurnal refleksimu. Cermin akan membantumu
          memahami apa yang sedang kamu rasakan, tanpa menghakimi dan tanpa
          terburu-buru memberi jawaban.
        </p>
        <Link
          href="/register"
          className="ink-button group mt-9 px-8"
        >
          Mulai bercermin
          <ArrowRight
            className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
