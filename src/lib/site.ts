export const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://cermin.tiarlab.com",
);

export const siteName = "Cermin";

export const siteDescription =
  "Cermin adalah jurnal refleksi pribadi untuk menulis, memahami emosi, melihat pola diri, dan menyimpan jejak pertumbuhan dengan lebih utuh.";

export function absoluteUrl(path = "/") {
  return new URL(path, siteUrl).toString();
}
