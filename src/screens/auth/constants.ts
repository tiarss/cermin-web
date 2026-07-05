export const oauthProviders = [
  {
    iconAlt: "Google logo",
    iconSrc: "/assets/auth/google-logo.png",
    label: "Lanjutkan dengan Google",
    provider: "google",
  },
  {
    iconAlt: "Apple logo",
    iconSrc: "/assets/auth/apple-logo.webp",
    label: "Lanjutkan dengan Apple",
    provider: "apple",
  },
] as const;

export const authHighlights = [
  "Tulisan pribadi tetap terasa seperti ruang yang tenang.",
  "Refleksi dirancang untuk membantu memahami emosi, bukan menilai.",
  "Mulai dari satu catatan kecil, lalu lihat polanya dari waktu ke waktu.",
];

export const oauthErrorMessages: Record<string, string> = {
  email_already_used:
    "Email ini sudah terdaftar dengan metode login lain. Masuk dengan metode sebelumnya atau gunakan email berbeda.",
  invalid_oauth_state:
    "Sesi OAuth tidak valid atau sudah kedaluwarsa. Silakan coba masuk lagi.",
  missing_oauth_code:
    "Kode OAuth tidak ditemukan. Silakan ulangi proses masuk.",
  oauth_failed:
    "Login OAuth gagal. Silakan coba lagi beberapa saat lagi.",
  oauth_provider_error:
    "Provider OAuth sedang bermasalah. Silakan coba lagi nanti.",
};

export const DEFAULT_OAUTH_ERROR_MESSAGE =
  "Login OAuth gagal. Silakan coba lagi.";
