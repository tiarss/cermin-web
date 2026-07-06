import { Archive, HeartHandshake, ScanLine } from "lucide-react";
import { featureCards } from "../constants";

const featureIcons = [HeartHandshake, ScanLine, Archive];

export function FeatureSection() {
  return (
    <section
      id="fitur"
      className="relative scroll-mt-28 overflow-hidden border-y border-warm-border bg-warm-paper px-5 py-24 sm:px-6 md:px-8 md:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-1/2 bg-[linear-gradient(90deg,transparent,rgba(15,110,86,0.06))]"
        aria-hidden="true"
      />
      <div className="scroll-reveal mx-auto max-w-6xl">
        <div className="grid gap-8 md:grid-cols-[0.92fr_0.55fr] md:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
              Mengapa Cermin
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold italic leading-tight md:text-6xl">
              Karena memahami diri dimulai dari berani melihat dengan jujur.
            </h2>
          </div>
          <p className="max-w-md text-base leading-8 text-warm-ink/62 md:justify-self-end">
            Cermin bukan untuk menilai siapa dirimu. Ia hadir untuk menemani
            kamu menulis jurnal, membaca rasa, dan melihat pola diri dengan
            lebih utuh.
          </p>
        </div>

        <div className="scroll-reveal-stagger mt-14 grid gap-5 md:grid-cols-3 lg:gap-6">
          {featureCards.map((feature, index) => {
            const Icon = featureIcons[index];

            return (
              <article
                key={feature.title}
                className="group h-full rounded-3xl border border-warm-border bg-warm-bg p-8 shadow-[0_18px_50px_rgba(58,58,46,0.06)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-warm-accent/35 md:p-9"
              >
                <div className="mb-8 flex size-12 items-center justify-center rounded-2xl bg-sage text-teal transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="font-serif text-3xl font-semibold italic">
                  {feature.title}
                </h3>
                <p className="mt-4 leading-7 text-warm-ink/65">
                  {feature.body}
                </p>
              </article>
            );
          })}
        </div>

        <div className="scroll-reveal mt-14 grid gap-5 rounded-[2rem] border border-warm-border bg-warm-bg/75 p-6 shadow-[0_18px_60px_rgba(58,58,46,0.06)] md:grid-cols-[0.45fr_1fr] md:p-8">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
            Ritme bercermin
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            {["Tulis", "Dipantulkan", "Dipahami"].map((label) => (
              <div
                key={label}
                className="rounded-2xl border border-warm-border/70 bg-warm-paper px-4 py-5 text-center"
              >
                <p className="font-serif text-3xl font-semibold italic">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
