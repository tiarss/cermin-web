import type { JournalEmotion } from "@/services/journal";

export const dashboardModes = [
  {
    description:
      "Aku ingin memahami perasaanku. Pahami, simpan, dan pelajari perjalanannya.",
    icon: "✧",
    id: "mirror",
    label: "Cerminkan",
  },
  {
    description:
      "Aku ingin menulis bebas dan menyimpan jejaknya, tanpa pantulan AI.",
    icon: "◌",
    id: "free_write",
    label: "Simpan Jejak",
  },
  {
    description:
      "Aku hanya ingin mengeluarkan ini. Lepaskan sepenuhnya. Tidak ada yang disimpan.",
    icon: "≋",
    id: "release",
    isLocked: true,
    label: "Lepaskan",
  },
] as const;

export type DashboardMode = (typeof dashboardModes)[number]["id"];

export const journalEmotionOptions = [
  "Senang",
  "Sedih",
  "Marah",
  "Cemas",
  "Tenang",
  "Lelah",
  "Harapan",
  "Kecewa",
  "Malu",
  "Bersalah",
  "Kesepian",
  "Bingung",
  "Hampa",
  "Stres",
  "Syukur",
  "Lainnya",
] as const satisfies readonly JournalEmotion[];
