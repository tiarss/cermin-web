import type { Metadata } from "next";
import { HomeView } from "@/screens/home";
import { absoluteUrl, siteDescription, siteName } from "@/lib/site";

export const metadata: Metadata = {
  title: "Jurnal refleksi pribadi untuk memahami diri",
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${siteName} - Jurnal refleksi pribadi untuk memahami diri`,
    description: siteDescription,
    url: absoluteUrl(),
  },
  twitter: {
    title: `${siteName} - Jurnal refleksi pribadi untuk memahami diri`,
    description: siteDescription,
  },
};

export default function Page() {
  return <HomeView />;
}
