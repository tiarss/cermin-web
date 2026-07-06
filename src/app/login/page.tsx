import type { Metadata } from "next";
import { LoginView } from "@/screens/auth";

export const metadata: Metadata = {
  title: "Masuk",
  description:
    "Masuk ke Cermin untuk melanjutkan jurnal refleksi pribadi, melihat arsip, dan menjaga jejak percakapan dengan diri sendiri.",
  alternates: {
    canonical: "/login",
  },
  robots: {
    index: false,
    follow: false,
  },
};

type LoginPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function Page({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return <LoginView error={getSearchParam(params.error)} />;
}
