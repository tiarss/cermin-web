import { howItWorksSteps } from "../constants";

export function HowItWorksSection() {
  return (
    <section
      id="cara-kerja"
      className="relative scroll-mt-28 px-5 py-24 sm:px-6 md:px-8 md:py-32 lg:py-36"
    >
      <div className="scroll-reveal mx-auto grid max-w-6xl gap-14 md:grid-cols-[0.82fr_1fr] md:items-start lg:gap-16">
        <div className="md:sticky md:top-32">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-warm-accent/70">
            Cara kerja
          </p>
          <h2 className="mt-4 font-serif text-4xl font-semibold italic leading-tight md:text-6xl">
            Mulai dari satu cerita. Temukan satu pemahaman baru.
          </h2>
          <p className="mt-6 max-w-md text-base leading-8 text-warm-ink/62">
            Cermin tidak memaksamu punya jawaban. Ia memberi ruang untuk
            menulis jurnal, melihat lebih dalam, lalu memahami apa yang sedang
            kamu bawa.
          </p>
        </div>

        <div className="scroll-reveal-stagger relative space-y-5 md:pl-8">
          <div
            className="absolute bottom-10 left-7 top-10 hidden w-px bg-gradient-to-b from-teal/0 via-teal/30 to-amber/0 md:block"
            aria-hidden="true"
          />
          {howItWorksSteps.map((step, index) => (
            <div
              key={step}
              className="relative grid grid-cols-[3.5rem_1fr] gap-5 rounded-3xl border border-warm-border bg-warm-paper p-7 shadow-[0_18px_50px_rgba(58,58,46,0.05)] transition-all duration-300 ease-out hover:-translate-y-1 hover:bg-warm-bg md:p-8"
            >
              <span className="relative z-10 flex size-14 items-center justify-center rounded-full bg-warm-ink font-serif text-2xl italic text-warm-bg shadow-[0_12px_30px_rgba(58,58,46,0.18)]">
                {index + 1}
              </span>
              <div className="self-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-teal/80">
                  Langkah 0{index + 1}
                </p>
                <p className="mt-2 text-xl leading-8 text-warm-ink/75">
                  {step}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
