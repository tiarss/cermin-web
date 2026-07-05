import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { QueryProvider } from "@/services/query";
import "./globals.css";

const inter = Inter({
  variable: "--font-family-inter",
  weight: ["400", "500", "600"],
  subsets: ["latin"],
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-family-cormorant-garamond",
  weight: ["400", "600"],
  style: ["normal", "italic"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Cermin - Ruang refleksi pribadi",
  description:
    "Cermin adalah ruang refleksi pribadi untuk melihat isi hati dan pikiran dengan lebih jujur, utuh, dan lembut.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${cormorantGaramond.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
