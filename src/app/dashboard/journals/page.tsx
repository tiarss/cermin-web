import type { Metadata } from "next";
import { JournalListView } from "@/screens/dashboard/view/JournalListView";

export const metadata: Metadata = {
  title: "Arsip Jurnal",
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return <JournalListView />;
}
