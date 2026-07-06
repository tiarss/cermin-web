import type { Metadata } from "next";
import { RegisterView } from "@/screens/auth";

export const metadata: Metadata = {
  title: "Daftar",
  description:
    "Buat akun Cermin untuk mulai menulis jurnal refleksi pribadi, memahami emosi, dan menyimpan jejak pertumbuhan.",
  alternates: {
    canonical: "/register",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <RegisterView />;
}
