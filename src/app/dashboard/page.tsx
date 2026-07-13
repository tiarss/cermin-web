import type { Metadata } from "next";
import { DashboardView } from "@/screens/dashboard";
import type { DashboardMode } from "@/screens/dashboard/constants";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: {
    index: false,
    follow: false,
  },
};

type DashboardPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getSearchParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default async function Page({ searchParams }: DashboardPageProps) {
  const params = await searchParams;
  const mode = getSearchParam(params.mode);
  const initialMode: DashboardMode | null =
    mode === "mirror" || mode === "free_write" ? mode : null;

  return <DashboardView initialMode={initialMode} />;
}
