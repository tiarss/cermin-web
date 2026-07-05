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
      "Aku hanya ingin mengeluarkan ini. Lepaskan sepenuhnya. Tidak ada yang disimpan.",
    icon: "≋",
    id: "release",
    isLocked: true,
    label: "Lepaskan",
  },
] as const;

export type DashboardMode = (typeof dashboardModes)[number]["id"];
