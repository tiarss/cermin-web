import Link from "next/link";
import { ArrowRight, PenLine } from "lucide-react";
import { heroStats, reflectionEmotions } from "../constants";

export function HeroSection() {
  return (
    <section className="relative scroll-mt-28 px-5 pb-20 pt-32 sm:px-6 md:px-8 md:pb-28 md:pt-40">
      <div className="absolute inset-x-0 top-0 -z-10 h-[820px] bg-[radial-gradient(circle_at_18%_14%,rgba(15,110,86,0.17),transparent_32%),radial-gradient(circle_at_82%_10%,rgba(250,199,117,0.28),transparent_28%),linear-gradient(180deg,var(--color-warm-bg),var(--color-warm-paper)_74%,var(--color-warm-bg))]" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:min-h-[calc(100vh-10rem)] lg:grid-cols-[1fr_0.86fr] lg:gap-16">
        <div className="hero-reveal max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-warm-border bg-warm-bg/75 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-warm-accent shadow-[0_12px_34px_rgba(58,58,46,0.06)]">
            <PenLine className="size-3.5" aria-hidden="true" />
            Ruang refleksi pribadi
          </p>
          <h1 className="font-serif text-6xl font-semibold italic leading-[0.94] text-warm-ink md:text-8xl">
            Cermin
          </h1>
          <p className="mt-6 max-w-2xl text-2xl leading-9 text-warm-ink md:text-4xl md:leading-[1.12]">
            Lihat dirimu dengan lebih{" "}
            <span className="journal-underline">utuh</span>.
          </p>
          <p className="mt-6 max-w-xl text-base leading-8 text-warm-ink/65 md:text-lg">
            Setiap hari kita bercermin untuk melihat wajah. Cermin membantumu
            berhenti sejenak untuk melihat isi hati dan pikiran, bukan untuk
            menghakimi, tetapi untuk memahami.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/register"
              className="ink-button group"
            >
              Mulai bercermin
              <ArrowRight
                className="ml-2 size-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/login"
              className="paper-button"
            >
              Masuk ke ruangmu
            </Link>
          </div>

          <div className="scroll-reveal-stagger mt-12 grid max-w-xl grid-cols-1 gap-3 text-left sm:grid-cols-3 sm:gap-5">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-warm-border/70 bg-warm-bg/55 p-4 shadow-[0_14px_34px_rgba(58,58,46,0.05)]"
              >
                <p className="font-serif text-3xl font-semibold italic">
                  {stat.value}
                </p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-warm-ink/45">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-reveal hero-reveal-delay relative lg:pb-0">
          <div className="letter-paper mx-auto w-full max-w-md rounded-[2rem] p-7 shadow-[0_30px_90px_rgba(58,58,46,0.14)] transition-transform duration-500 hover:-translate-y-1 md:p-9">
            <div className="mb-8 flex items-center justify-between border-b border-warm-border pb-5">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
                  Cerita hari ini
                </p>
                <p className="mt-1 font-serif text-2xl italic">Minggu sore</p>
              </div>
              <div className="wax-seal" aria-hidden="true" />
            </div>

            <div className="space-y-5 text-base leading-8 text-warm-ink/80">
              <p>
                Aku merasa penuh hari ini. Banyak hal berjalan cepat, sementara
                ada bagian dari diriku yang belum sempat benar-benar didengar.
              </p>
              <p>
                Mungkin aku tidak butuh jawaban yang sempurna. Mungkin aku
                hanya perlu melihat apa yang sedang terjadi dengan lebih jujur.
              </p>
            </div>

            <div
              id="refleksi"
              className="mt-8 rounded-3xl border border-teal/15 bg-sage/70 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.5)]"
            >
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-teal">
                Pantulan Cermin
              </p>
              <p className="mt-3 font-serif text-2xl italic leading-8 text-warm-ink">
                Kamu sedang belajar melihat dirimu secara utuh, tanpa perlu
                langsung menilai apa yang kamu rasakan.
              </p>
              <div className="mt-5 flex flex-wrap gap-2">
                {reflectionEmotions.map((emotion) => (
                  <span
                    key={emotion}
                    className="rounded-full bg-warm-bg px-3 py-2 text-xs font-semibold text-teal"
                  >
                    {emotion}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
