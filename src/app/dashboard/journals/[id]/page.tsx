import type { Metadata } from "next";
import { JournalResultView } from "@/screens/dashboard/view/JournalResultView";

export const metadata: Metadata = {
  title: "Hasil Refleksi",
  robots: {
    index: false,
    follow: false,
  },
};

type JournalResultPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: JournalResultPageProps) {
  const { id } = await params;

  return <JournalResultView journalId={Number(id)} />;
}
