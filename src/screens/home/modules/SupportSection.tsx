import { BookOpenCheck, CloudRain, Waves } from "lucide-react";

const supportMoments = [
  {
    icon: Waves,
    title: "Saat pikiran penuh",
    body: "Beri ruang untuk hal-hal yang terlalu lama kamu simpan sendiri.",
    accent: "bg-amber",
  },
  {
    icon: CloudRain,
    title: "Saat emosi sulit dinamai",
    body: "Temukan bahasa untuk rasa yang selama ini hanya terasa samar.",
    accent: "bg-sage",
  },
  {
    icon: BookOpenCheck,
    title: "Saat ingin mengenal diri lagi",
    body: "Baca kembali jejakmu dan lihat dirimu dengan lebih utuh.",
    accent: "bg-teal",
  },
];

export function SupportSection() {
  return (
    <section
      id="refleksi"
      className="relative scroll-mt-28 overflow-hidden bg-warm-ink px-5 py-24 text-warm-bg sm:px-6 md:px-8 md:py-32 lg:py-36"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_22%_20%,rgba(250,199,117,0.18),transparent_28%),radial-gradient(circle_at_82%_70%,rgba(15,110,86,0.28),transparent_34%)]"
        aria-hidden="true"
      />
      <div className="scroll-reveal relative mx-auto grid max-w-6xl gap-12 md:grid-cols-[1fr_0.8fr] md:items-end lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-amber">
            Untuk hari yang berat
          </p>
          <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold italic leading-tight md:text-6xl">
            Saat sulit memahami diri, mulai dari melihat lebih dalam.
          </h2>
        </div>
        <p className="text-lg leading-8 text-warm-bg/70">
          Kamu tidak perlu datang dengan jawaban. Cukup datang dengan cerita
          yang jujur. Cermin hadir untuk menemani proses memahami, bukan untuk
          menentukan siapa dirimu.
        </p>
      </div>
      <div className="scroll-reveal-stagger relative mx-auto mt-14 grid max-w-6xl gap-4 md:grid-cols-3">
        {supportMoments.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-3xl border border-warm-bg/12 bg-warm-bg/[0.06] p-6 text-warm-bg shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] transition-all duration-300 ease-out hover:-translate-y-1 hover:border-warm-bg/24 hover:bg-warm-bg/[0.09] md:p-7"
            >
              <div
                className={`absolute inset-x-6 top-0 h-px ${item.accent} opacity-70 transition-opacity duration-300 group-hover:opacity-100`}
                aria-hidden="true"
              />
              <div className="mb-7 flex size-12 items-center justify-center rounded-2xl border border-warm-bg/12 bg-warm-bg/[0.08] text-amber shadow-[0_14px_30px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-105">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <p className="font-serif text-2xl font-semibold italic leading-8 md:text-[1.7rem]">
                {item.title}
              </p>
              <p className="mt-4 max-w-sm text-sm leading-7 text-warm-bg/62">
                {item.body}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
