import { JournalResultView } from "@/screens/dashboard/view/JournalResultView";

type JournalResultPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: JournalResultPageProps) {
  const { id } = await params;

  return <JournalResultView journalId={Number(id)} />;
}
